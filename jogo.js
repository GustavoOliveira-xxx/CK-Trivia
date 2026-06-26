const bancoPerguntas = [
    {
        pergunta: 'Qual país tem a cidade de Ottawa como capital?',
        opcoes: ['Canadá', 'Austrália', 'Irlanda', 'Suécia'],
        correta: 0
    },
    {
        pergunta: 'Em que ano ocorreu a Proclamação da República no Brasil?',
        opcoes: ['1822', '1889', '1930', '1964'],
        correta: 1
    },
    {
        pergunta: 'Quem descobriu a penicilina?',
        opcoes: ['Isaac Newton', 'Louis Pasteur', 'Alexander Fleming', 'Charles Darwin'],
        correta: 2
    },
    {
        pergunta: 'Qual é a fórmula química da água?',
        opcoes: ['CO2', 'H2O', 'NaCl', 'O2'],
        correta: 1
    },
    {
        pergunta: 'Um polígono de oito lados é chamado de:',
        opcoes: ['Hexágono', 'Heptágono', 'Octógono', 'Decágono'],
        correta: 2
    },
    {
        pergunta: 'Qual foi a primeira capital do Brasil?',
        opcoes: ['Rio de Janeiro', 'Brasília', 'Salvador', 'São Paulo'],
        correta: 2
    },
    {
        pergunta: 'Em qual continente está localizado o Catar?',
        opcoes: ['África', 'Ásia', 'Europa', 'Oceania'],
        correta: 1
    },
    {
        pergunta: 'Quem escreveu a obra “O Cortiço”?',
        opcoes: ['Aluísio Azevedo', 'Machado de Assis', 'José de Alencar', 'Graciliano Ramos'],
        correta: 0
    },
    {
        pergunta: 'Qual camada da atmosfera é a mais próxima da superfície da Terra?',
        opcoes: ['Estratosfera', 'Mesosfera', 'Troposfera', 'Termosfera'],
        correta: 2
    },
    {
        pergunta: 'Qual destes navegadores foi desenvolvido pela Mozilla?',
        opcoes: ['Edge', 'Opera', 'Firefox', 'Safari'],
        correta: 2
    },
    {
        pergunta: 'Qual é o maior osso do corpo humano?',
        opcoes: ['Tíbia', 'Fêmur', 'Úmero', 'Rádio'],
        correta: 1
    },
    {
        pergunta: 'A Revolução Francesa começou em qual ano?',
        opcoes: ['1789', '1815', '1492', '1914'],
        correta: 0
    },
    {
        pergunta: 'Qual país é cortado pela Linha do Equador e pelo Meridiano de Greenwich?',
        opcoes: ['Nigéria', 'Gana', 'Gabão', 'Argélia'],
        correta: 1
    },
    {
        pergunta: 'Qual é o resultado de 15²?',
        opcoes: ['125', '205', '225', '235'],
        correta: 2
    },
    {
        pergunta: 'Quem pintou o teto da Capela Sistina?',
        opcoes: ['Michelangelo', 'Leonardo da Vinci', 'Rafael', 'Donatello'],
        correta: 0
    },
    {
        pergunta: 'Qual destes elementos químicos é um gás nobre?',
        opcoes: ['Hélio', 'Cloro', 'Sódio', 'Carbono'],
        correta: 0
    },
    {
        pergunta: 'Em qual país fica a cidade de Machu Picchu?',
        opcoes: ['Chile', 'Peru', 'México', 'Bolívia'],
        correta: 1
    },
    {
        pergunta: 'Qual função do HTML é usada para criar um link?',
        opcoes: ['<div>', '<a>', '<p>', '<img>'],
        correta: 1
    },
    {
        pergunta: 'Qual cientista formulou as três leis do movimento clássico?',
        opcoes: ['Galileu Galilei', 'Albert Einstein', 'Isaac Newton', 'Niels Bohr'],
        correta: 2
    },
    {
        pergunta: 'A soma dos ângulos internos de um triângulo é:',
        opcoes: ['90°', '180°', '270°', '360°'],
        correta: 1
    },
    {
        pergunta: 'Qual é a moeda oficial do Japão?',
        opcoes: ['Won', 'Yuan', 'Iene', 'Dólar'],
        correta: 2
    },
    {
        pergunta: 'Quem foi o líder sul-africano que passou 27 anos preso e depois se tornou presidente?',
        opcoes: ['Nelson Mandela', 'Desmond Tutu', 'Fidel Castro', 'Kofi Annan'],
        correta: 0
    },
    {
        pergunta: 'Qual destas opções é um sistema operacional?',
        opcoes: ['Chrome', 'Linux', 'Google', 'JavaScript'],
        correta: 1
    },
    {
        pergunta: 'O que mede a escala Richter?',
        opcoes: ['Temperatura', 'Intensidade dos ventos', 'Magnitude de terremotos', 'Profundidade dos oceanos'],
        correta: 2
    },
    {
        pergunta: 'Qual destas obras é de Clarice Lispector?',
        opcoes: ['A Hora da Estrela', 'Vidas Secas', 'Capitães da Areia', 'Iracema'],
        correta: 0
    },
    {
        pergunta: 'Na informática, a sigla CPU significa:',
        opcoes: ['Central Process Unit', 'Central Processing Unit', 'Computer Personal Unit', 'Control Program Utility'],
        correta: 1
    },
    {
        pergunta: 'Qual oceano banha a costa leste do Brasil?',
        opcoes: ['Pacífico', 'Índico', 'Atlântico', 'Ártico'],
        correta: 2
    },
    {
        pergunta: 'Qual destes países não faz parte da América do Sul?',
        opcoes: ['Suriname', 'Panamá', 'Paraguai', 'Uruguai'],
        correta: 1
    },
    {
        pergunta: 'Qual era o nome do navio de Charles Darwin em sua viagem mais famosa?',
        opcoes: ['Santa Maria', 'Endeavour', 'Beagle', 'Victoria'],
        correta: 2
    },
    {
        pergunta: 'O número romano XL representa:',
        opcoes: ['60', '50', '40', '30'],
        correta: 2
    },
    {
        pergunta: 'Qual é a unidade básica da vida?',
        opcoes: ['Átomo', 'Célula', 'Molécula', 'Tecido'],
        correta: 1
    },
    {
        pergunta: 'Qual destes autores pertence ao Arcadismo no Brasil?',
        opcoes: ['Tomás Antônio Gonzaga', 'Castro Alves', 'Manuel Bandeira', 'José de Anchieta'],
        correta: 0
    },
    {
        pergunta: 'Que instrumento mede a pressão atmosférica?',
        opcoes: ['Termômetro', 'Barômetro', 'Anemômetro', 'Higrômetro'],
        correta: 1
    },
    {
        pergunta: 'No CSS, qual propriedade altera a cor do texto?',
        opcoes: ['background-color', 'font-style', 'color', 'text-size'],
        correta: 2
    },
    {
        pergunta: 'Qual destes países tem Lisboa como capital?',
        opcoes: ['Espanha', 'Itália', 'Portugal', 'Grécia'],
        correta: 2
    },
    {
        pergunta: 'Qual é o menor planeta do Sistema Solar atualmente?',
        opcoes: ['Mercúrio', 'Marte', 'Vênus', 'Netuno'],
        correta: 0
    }
];

const startCard = document.getElementById('startCard');
const quizCard = document.getElementById('quizCard');
const playerNameInput = document.getElementById('playerName');
const startGameBtn = document.getElementById('startGameBtn');
const questionNumber = document.getElementById('questionNumber');
const scoreElement = document.getElementById('score');
const timerElement = document.getElementById('timer');
const questionText = document.getElementById('questionText');
const optionsGrid = document.getElementById('optionsGrid');
const feedbackBox = document.getElementById('feedbackBox');
const progressFill = document.getElementById('progressFill');
const loadingOverlay = document.getElementById('loadingOverlay');
const loadingText = document.getElementById('loadingText');

let perguntas = [];
let indiceAtual = 0;
let pontuacao = 0;
let acertos = 0;
let tempoAtual = 20;
let intervaloTempo;
let jogador = '';
let respondendo = false;

function embaralharLista(lista) {
    const copia = [...lista];

    for (let i = copia.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const temp = copia[i];
        copia[i] = copia[j];
        copia[j] = temp;
    }

    return copia;
}

function selecionarPerguntas() {
    perguntas = embaralharLista(bancoPerguntas).slice(0, 12);
}

function iniciarJogo() {
    jogador = playerNameInput.value.trim();

    if (jogador === '') {
        alert('Digite o nome do jogador para começar.');
        return;
    }

    selecionarPerguntas();
    startCard.classList.add('hidden');
    quizCard.classList.remove('hidden');
    indiceAtual = 0;
    pontuacao = 0;
    acertos = 0;
    mostrarPergunta();
}

function mostrarPergunta() {
    limparIntervalo();
    respondendo = false;
    tempoAtual = 20;
    timerElement.textContent = tempoAtual;

    const perguntaAtual = perguntas[indiceAtual];

    questionNumber.textContent = (indiceAtual + 1) + ' / ' + perguntas.length;
    scoreElement.textContent = pontuacao;
    questionText.textContent = perguntaAtual.pergunta;
    feedbackBox.textContent = 'Escolha uma alternativa para continuar.';
    progressFill.style.width = (indiceAtual / perguntas.length) * 100 + '%';

    optionsGrid.innerHTML = '';

    for (let i = 0; i < perguntaAtual.opcoes.length; i++) {
        const botao = document.createElement('button');
        botao.className = 'option-btn';
        botao.textContent = perguntaAtual.opcoes[i];
        botao.onclick = function () {
            verificarResposta(i, botao);
        };
        optionsGrid.appendChild(botao);
    }

    intervaloTempo = setInterval(function () {
        tempoAtual--;
        timerElement.textContent = tempoAtual;

        if (tempoAtual <= 0) {
            limparIntervalo();
            tratarTempoEsgotado();
        }
    }, 1000);
}

function verificarResposta(indiceEscolhido, botaoClicado) {
    if (respondendo) {
        return;
    }

    respondendo = true;
    limparIntervalo();

    const perguntaAtual = perguntas[indiceAtual];
    const botoes = document.querySelectorAll('.option-btn');

    for (let i = 0; i < botoes.length; i++) {
        botoes[i].disabled = true;
    }

    if (indiceEscolhido === perguntaAtual.correta) {
        const bonusTempo = tempoAtual * 5;
        pontuacao += 100 + bonusTempo;
        acertos++;
        botaoClicado.classList.add('correct');
        feedbackBox.textContent = 'Resposta correta! Você ganhou ' + (100 + bonusTempo) + ' pontos.';
    } else {
        botaoClicado.classList.add('wrong');
        botoes[perguntaAtual.correta].classList.add('correct');
        feedbackBox.textContent = 'Resposta incorreta. A correta era: ' + perguntaAtual.opcoes[perguntaAtual.correta] + '.';
    }

    scoreElement.textContent = pontuacao;

    setTimeout(function () {
        proximaEtapa();
    }, 1600);
}

function tratarTempoEsgotado() {
    if (respondendo) {
        return;
    }

    respondendo = true;

    const perguntaAtual = perguntas[indiceAtual];
    const botoes = document.querySelectorAll('.option-btn');

    for (let i = 0; i < botoes.length; i++) {
        botoes[i].disabled = true;
    }

    botoes[perguntaAtual.correta].classList.add('correct');
    feedbackBox.textContent = 'O tempo acabou. A correta era: ' + perguntaAtual.opcoes[perguntaAtual.correta] + '.';

    setTimeout(function () {
        proximaEtapa();
    }, 1600);
}

function proximaEtapa() {
    mostrarCarregamento('Processando rodada...');

    setTimeout(function () {
        esconderCarregamento();
        indiceAtual++;

        if (indiceAtual < perguntas.length) {
            mostrarPergunta();
        } else {
            finalizarJogo();
        }
    }, 1000);
}

function finalizarJogo() {
    progressFill.style.width = '100%';

    const resultadoAtual = {
        nome: jogador,
        pontos: pontuacao,
        acertos: acertos,
        total: perguntas.length
    };

    localStorage.setItem('ckTriviaResultadoAtual', JSON.stringify(resultadoAtual));

    let ranking = localStorage.getItem('ckTriviaRanking');

    if (ranking) {
        ranking = JSON.parse(ranking);
    } else {
        ranking = [];
    }

    ranking.push(resultadoAtual);
    ranking.sort(function (a, b) {
        return b.pontos - a.pontos;
    });

    if (ranking.length > 5) {
        ranking = ranking.slice(0, 5);
    }

    localStorage.setItem('ckTriviaRanking', JSON.stringify(ranking));

    mostrarCarregamento('Finalizando resultado...');

    setTimeout(function () {
        window.location.href = 'resultado.html';
    }, 1400);
}

function mostrarCarregamento(texto) {
    loadingText.textContent = texto;
    loadingOverlay.classList.add('show');
}

function esconderCarregamento() {
    loadingOverlay.classList.remove('show');
}

function limparIntervalo() {
    clearInterval(intervaloTempo);
}

startGameBtn.addEventListener('click', iniciarJogo);
