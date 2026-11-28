const PREFIXO = 'stockflow:';

function salvarDados(chave, valor) {
    const texto = JSON.stringify(valor);
    localStorage.setItem(PREFIXO + chave, texto);
}

function carregarDados(chave, padrao) {
    const texto = localStorage.getItem(PREFIXO + chave);

        if (texto === null) {
            return padrao;
        }
}
