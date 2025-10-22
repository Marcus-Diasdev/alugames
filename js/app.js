let alugados = 0;

function alterarStatus(num) {
    let gameSelect = document.getElementById(`game-${num}`);
    let gameName = gameSelect.querySelector('p').innerText;
    let gameButton = gameSelect.querySelector('a');
    let gameImage = gameSelect.querySelector('div');
   
    if (gameButton.classList.contains('dashboard__item__button--return')) {
        if (!confirm(`Você tem certeza que quer devolver o jogo "${gameName}"?`)) return;
        gameButton.classList.remove('dashboard__item__button--return');
        gameButton.innerText = 'Alugar';
        gameImage.classList.remove('dashboard__item__img--rented');
        alert(`Jogo "${gameName}" devolvido!`);
    } else {
        if (!confirm(`Você tem certeza que quer alugar o jogo "${gameName}"?`)) return;
        gameButton.classList.add('dashboard__item__button--return');
        gameButton.innerText = 'Devolver';
        gameImage.classList.add('dashboard__item__img--rented');
        alert(`Jogo "${gameName}" alugado!`);
        alugar();
    }
}

function alugar() {
    alugados++;
    console.log(`Numero de total jogos alugados: ${alugados}`);
}