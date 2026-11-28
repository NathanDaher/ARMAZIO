const botoes = document.querySelectorAll('.nav-btn');
//
const telas = document.querySelectorAll('.tela');

function mostrarTela (nome) {
    telas.forEach(function (tela) {
    tela.classList.remove('ativa');
});

    document.getElementById(nome).classList.add('ativa')
}
   
    botoes.forEach(function (botao) {
        botao.addEventListener('click', function () {
            botoes.forEach(function (b) {
                b.classList.remove('active');
            });
            botao.classList.add('active');

            mostrarTela(botao.dataset.tela);
        });
    });
