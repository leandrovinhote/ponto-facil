const hora = document.getElementById("hora");
const data = document.getElementById("data");
const botao = document.getElementById("btn-registro");
const mensagem = document.getElementById("mensagem");
const lista = document.getElementById("lista-registros");

let tipoRegistro = "Entrada";

function atualizarRelogio() {
    const agora = new Date();

    hora.textContent = agora.toLocaleTimeString("pt-BR");

    data.textContent = agora.toLocaleDateString("pt-BR", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    });
}

function atualizarBotao() {
    const ultimo = obterUltimoRegistro();

    if (ultimo && ultimo.tipo === "Entrada") {
        tipoRegistro = "Saída";
        botao.textContent = "Registrar Saída";
        botao.className = "saida";
    } else {
        tipoRegistro = "Entrada";
        botao.textContent = "Registrar Entrada";
        botao.className = "entrada";
    }
}

function exibirHistorico() {
    const registros = obterRegistrosHoje().reverse();

    lista.innerHTML = "";

    if (registros.length === 0) {
        const aviso = document.createElement("p");

        aviso.className = "vazio";
        aviso.textContent = "Nenhum registro realizado.";

        lista.appendChild(aviso);
        return;
    }

    registros.forEach(registro => {
        const item = document.createElement("div");
        item.className = "registro";

        const foto = document.createElement("img");
        foto.src = registro.foto;
        foto.alt = "Foto do registro";

        const informacoes = document.createElement("div");
        informacoes.className = "informacoes";

        const tipo = document.createElement("h3");
        tipo.textContent = registro.tipo;

        tipo.className = registro.tipo === "Entrada"
            ? "tipo-entrada"
            : "tipo-saida";

        const horario = document.createElement("p");

        horario.textContent = "Horário: " +
            new Date(registro.dataHora).toLocaleTimeString("pt-BR");

        const latitude = document.createElement("p");
        latitude.textContent = "Latitude: " +
            registro.latitude.toFixed(6);

        const longitude = document.createElement("p");
        longitude.textContent = "Longitude: " +
            registro.longitude.toFixed(6);

        informacoes.append(tipo, horario, latitude, longitude);
        item.append(foto, informacoes);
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

atualizarRelogio();
setInterval(atualizarRelogio, 1000);

atualizarBotao();
exibirHistorico();

let diaAtual = new Date().toDateString();

setInterval(() => {
    const hoje = new Date().toDateString();

    if (hoje !== diaAtual) {
        diaAtual = hoje;
        exibirHistorico();
    }
}, 1000);

if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js")
        .catch(erro => {
            console.error("Erro no funcionamento offline:", erro);
        });
}