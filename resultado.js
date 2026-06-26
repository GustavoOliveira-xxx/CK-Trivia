const playerResult = document.getElementById('playerResult');
const scoreResult = document.getElementById('scoreResult');
const hitsResult = document.getElementById('hitsResult');
const rateResult = document.getElementById('rateResult');
const messageBox = document.getElementById('messageBox');
const rankingList = document.getElementById('rankingList');
const playAgainBtn = document.getElementById('playAgainBtn');
const homeBtn = document.getElementById('homeBtn');
const clearRankingBtn = document.getElementById('clearRankingBtn');

function carregarResultado() {
    const resultadoSalvo = localStorage.getItem('ckTriviaResultadoAtual');

    if (!resultadoSalvo) {
        playerResult.textContent = '-';
        scoreResult.textContent = '0';
        hitsResult.textContent = '0 / 12';
        rateResult.textContent = '0%';
        messageBox.textContent = 'Nenhum resultado foi encontrado. Faça uma rodada para visualizar o desempenho.';
        return;
    }

    const resultado = JSON.parse(resultadoSalvo);
    const porcentagem = Math.round((resultado.acertos / resultado.total) * 100);

    playerResult.textContent = resultado.nome;
    scoreResult.textContent = resultado.pontos;
    hitsResult.textContent = resultado.acertos + ' / ' + resultado.total;
    rateResult.textContent = porcentagem + '%';

    if (porcentagem >= 80) {
        messageBox.textContent = 'Excelente desempenho! O jogador mostrou domínio muito forte nas perguntas do CK Trivia.';
    } else if (porcentagem >= 50) {
        messageBox.textContent = 'Bom resultado! Houve um desempenho consistente, com boa leitura das alternativas e das perguntas.';
    } else {
        messageBox.textContent = 'Resultado regular. Ainda assim, o jogador concluiu a rodada e pode tentar novamente para subir no ranking.';
    }
}

function carregarRanking() {
    const rankingSalvo = localStorage.getItem('ckTriviaRanking');

    if (!rankingSalvo) {
        rankingList.innerHTML = '<p class="empty-ranking">O ranking ainda está vazio.</p>';
        return;
    }

    const ranking = JSON.parse(rankingSalvo);

    if (ranking.length === 0) {
        rankingList.innerHTML = '<p class="empty-ranking">O ranking ainda está vazio.</p>';
        return;
    }

    rankingList.innerHTML = '';

    for (let i = 0; i < ranking.length; i++) {
        const item = document.createElement('div');
        item.className = 'ranking-item';
        item.innerHTML =
            '<div class="position">#' + (i + 1) + '</div>' +
            '<div class="player-name">' + ranking[i].nome + '</div>' +
            '<div class="player-score">' + ranking[i].pontos + ' pts</div>';

        rankingList.appendChild(item);
    }
}

function limparRanking() {
    const confirmar = confirm('Deseja realmente apagar o ranking local?');

    if (confirmar) {
        localStorage.removeItem('ckTriviaRanking');
        carregarRanking();
    }
}

playAgainBtn.addEventListener('click', function () {
    window.location.href = 'jogo.html';
});

homeBtn.addEventListener('click', function () {
    window.location.href = 'index.html';
});

clearRankingBtn.addEventListener('click', limparRanking);

carregarResultado();
carregarRanking();
