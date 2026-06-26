const tutorialBtn = document.getElementById('tutorialBtn');
const startBtn = document.getElementById('startBtn');
const tutorialModal = document.getElementById('tutorialModal');
const closeTutorial = document.getElementById('closeTutorial');
const loadingOverlay = document.getElementById('loadingOverlay');

function abrirTutorial() {
    tutorialModal.classList.remove('hidden');
}

function fecharTutorial() {
    tutorialModal.classList.add('hidden');
}

function entrarNoJogo() {
    loadingOverlay.classList.add('show');

    setTimeout(function () {
        window.location.href = 'jogo.html';
    }, 1400);
}

tutorialBtn.addEventListener('click', abrirTutorial);
closeTutorial.addEventListener('click', fecharTutorial);
startBtn.addEventListener('click', entrarNoJogo);

tutorialModal.addEventListener('click', function (event) {
    if (event.target === tutorialModal) {
        fecharTutorial();
    }
});
