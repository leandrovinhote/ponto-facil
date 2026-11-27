const hora = document.getElementById("hora");
const data = document.getElementById("data");
const botao = document.getElementById("btn-registro");
const mensagem = document.getElementById("mensagem");
const lista = document.getElementById("lista-registros");
const conexao = document.getElementById("conexao");
const statusJornada = document.getElementById("status-jornada");
const totalHoras = document.getElementById("total-horas");
const quantidade = document.getElementById("quantidade");

let tipoRegistro = "Entrada";
let diaAtual = new Date().toDateString();

function atualizarRelogio() {
    const agora = new Date();

    hora.textContent = agora.toLocaleTimeString("pt-BR");

    data.textContent = agora.toLocaleDateString("pt-BR", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    });

    atualizarHoras();

    if (agora.toDateString() !== diaAtual) {
        diaAtual = agora.toDateString();
        exibirHistorico();
    }
}

function atualizarConexao() {
    if (navigator.onLine) {
        conexao.textContent = "Online";
        conexao.className = "conexao online";
    } else {
        conexao.textContent = "Offline";
        conexao.className = "conexao offline";
    }
}

function atualizarBotao() {
    const ultimo = obterUltimoRegistro();

    if (ultimo && ultimo.tipo === "Entrada") {
        tipoRegistro = "Saída";

        botao.textContent = "Registrar Saída";
        botao.className = "saida";

        statusJornada.textContent = "Em expediente";
        statusJornada.className = "em-expediente";

    } else {
        tipoRegistro = "Entrada";

        botao.textContent = "Registrar Entrada";
        botao.className = "entrada";

        statusJornada.textContent = "Fora do expediente";
        statusJornada.className = "fora-expediente";
    }
}

function atualizarHoras() {
    const registros = obterRegistros();
    const agora = new Date();

    const inicioDia = new Date(agora);
    inicioDia.setHours(0, 0, 0, 0);

    let total = 0;
    let entrada = null;

    registros.forEach(registro => {
        const horario = new Date(registro.dataHora).getTime();

        if (registro.tipo === "Entrada") {
            entrada = horario;

        } else if (registro.tipo === "Saída" && entrada !== null) {
            const inicio = Math.max(entrada, inicioDia.getTime());
            const fim = Math.min(horario, agora.getTime());

            total += Math.max(0, fim - inicio);

            entrada = null;
        }
    });

    if (entrada !== null) {
        const inicio = Math.max(entrada, inicioDia.getTime());

        total += Math.max(0, agora.getTime() - inicio);
    }

    const minutosTotais = Math.floor(total / 60000);
    const horas = Math.floor(minutosTotais / 60);
    const minutos = minutosTotais % 60;

    totalHoras.textContent =
        String(horas).padStart(2, "0") + "h " +
        String(minutos).padStart(2, "0") + "min";
}

function exibirHistorico() {
    const registros = obterRegistrosHoje().reverse();

    lista.innerHTML = "";

    quantidade.textContent = registros.length === 1
        ? "1 registro"
        : registros.length + " registros";

    if (registros.length === 0) {
        const aviso = document.createElement("p");

        aviso.className = "vazio";
        aviso.textContent = "Nenhum registro realizado.";

        lista.appendChild(aviso);
        return;
    }

    registros.forEach(registro => {
        const item = document.createElement("details");
        item.className = "registro";

        const resumo = document.createElement("summary");

        const icone = document.createElement("span");
        icone.className = "icone-registro";

        if (registro.tipo === "Entrada") {
            icone.textContent = "↳";
            icone.classList.add("tipo-entrada");
        } else {
            icone.textContent = "↗";
            icone.classList.add("tipo-saida");
        }

        const informacoes = document.createElement("div");
        informacoes.className = "informacoes";

        const tipo = document.createElement("h3");
        tipo.textContent = registro.tipo;

        tipo.className = registro.tipo === "Entrada"
            ? "tipo-entrada"
            : "tipo-saida";

        const dataHora = new Date(registro.dataHora);

        const horario = document.createElement("p");

        horario.textContent =
            dataHora.toLocaleDateString("pt-BR") +
            " às " +
            dataHora.toLocaleTimeString("pt-BR");

        informacoes.append(tipo, horario);
        resumo.append(icone, informacoes);

        const detalhes = document.createElement("div");
        detalhes.className = "detalhes";

        const foto = document.createElement("img");
        foto.src = registro.foto;
        foto.alt = "Foto do registro";

        const localizacao = document.createElement("div");

        const latitude = document.createElement("p");
        latitude.textContent =
            "Latitude: " + registro.latitude.toFixed(6);

        const longitude = document.createElement("p");
        longitude.textContent =
            "Longitude: " + registro.longitude.toFixed(6);

        const armazenamento = document.createElement("p");
        armazenamento.textContent = "Registro salvo localmente";

        localizacao.append(latitude, longitude, armazenamento);
        detalhes.append(foto, localizacao);

        item.append(resumo, detalhes);
        lista.appendChild(item);
    });
}

async function registrarPonto() {
    botao.disabled = true;

    try {
        mensagem.textContent = "Obtendo localização...";

        const localizacao = await obterLocalizacao();

        mensagem.textContent = "Olhe para a câmera...";

        const foto = await capturarFoto();

        const registro = {
            tipo: tipoRegistro,
            dataHora: new Date().toISOString(),
            foto: foto,
            latitude: localizacao.latitude,
            longitude: localizacao.longitude
        };

        salvarRegistro(registro);

        mensagem.textContent =
            tipoRegistro + " registrada com sucesso!";

        atualizarBotao();
        atualizarHoras();
        exibirHistorico();

    } catch (erro) {
        if (erro.name === "QuotaExceededError") {
            mensagem.textContent = "Armazenamento local cheio.";
        } else {
            mensagem.textContent = erro.message;
        }

    } finally {
        botao.disabled = false;
    }
}

botao.addEventListener("click", registrarPonto);

window.addEventListener("online", atualizarConexao);
window.addEventListener("offline", atualizarConexao);

atualizarConexao();
atualizarBotao();
atualizarRelogio();
exibirHistorico();

setInterval(atualizarRelogio, 1000);

if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js")
        .catch(erro => {
            console.error("Erro no funcionamento offline:", erro);
        });
}