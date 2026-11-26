const CHAVE_REGISTROS = "registrosPonto";

function obterRegistros() {
    const dados = localStorage.getItem(CHAVE_REGISTROS);

    return dados ? JSON.parse(dados) : [];
}

function salvarRegistro(registro) {
    const registros = obterRegistros();

    registros.push(registro);

    localStorage.setItem(
        CHAVE_REGISTROS,
        JSON.stringify(registros)
    );
}

function obterRegistrosHoje() {
    const hoje = new Date().toDateString();

    return obterRegistros().filter(registro => {
        return new Date(registro.dataHora).toDateString() === hoje;
    });
}

function obterUltimoRegistro() {
    const registros = obterRegistros();

    return registros[registros.length - 1] || null;
}