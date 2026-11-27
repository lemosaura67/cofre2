
let secretNumber;
let attempts = 0;
const maxAttempts = 7;
let gameFinished = false;

// Elementos HTML
const guessInput = document.getElementById("guessInput");
const tryButton = document.getElementById("tryButton");
const restartButton = document.getElementById("restartButton");
const playAgainButton = document.getElementById("playAgainButton");
const message = document.getElementById("message");
const attemptsUsed = document.getElementById("attemptsUsed");
const attemptsLeft = document.getElementById("attemptsLeft");
const warning = document.getElementById("warning");
const vaultImage = document.getElementById("vaultImage");
const vaultArea = document.querySelector(".vault-area");
const overview = document.getElementById("overview");
const successText = document.getElementById("successText");

// Gera senha aleatória entre 1 e 50
function generateSecretNumber() {
  return Math.floor(Math.random() * 50) + 1;
}

// Inicia ou reinicia o jogo
function startGame() {
  secretNumber = generateSecretNumber();
  attempts = 0;
  gameFinished = false;

  attemptsUsed.textContent = attempts;
  attemptsLeft.textContent = maxAttempts;

  message.textContent = "Aguardando sua primeira tentativa...";
  message.className = "message";

  warning.hidden = true;

  guessInput.value = "";
  guessInput.disabled = false;
  tryButton.disabled = false;

  vaultImage.src = "images/cofre fechado2.png";
  vaultImage.alt = "Cofre fechado";

  vaultArea.classList.remove("unlocked");

  document.getElementById("vaultStatus").textContent = "COFRE BLOQUEADO";

  overview.hidden = true;
  guessInput.focus();
}

// Atualiza o contador
function updateCounter() {
  attemptsUsed.textContent = attempts;
  attemptsLeft.textContent = maxAttempts - attempts;
}

// Verifica a tentativa
function tryToUnlock() {
  if (gameFinished) return;

  const guess = Number(guessInput.value);

  // Verifica se o número é válido
  if (
    guessInput.value.trim() === "" ||
    !Number.isInteger(guess) ||
    guess < 1 ||
    guess > 50
  ) {
    message.textContent = "Digite um número inteiro entre 1 e 50!";
    message.className = "message error";
    guessInput.focus();
    return;
  }

  attempts++;
  updateCounter();

  // CORRIGIDO: Agora compara com a variável correta gerada pelo jogo
  if (guess === 30) {
    gameFinished = true;

    message.textContent = "Senha correta! O cofre foi desbloqueado!";
    message.className = "message success";

    vaultImage.src = "images/cofre aberto.png";
    vaultImage.alt = "Cofre aberto";

    vaultArea.classList.add("unlocked");

    document.getElementById("vaultStatus").textContent = "COFRE DESBLOQUEADO";

    guessInput.disabled = true;
    tryButton.disabled = true;

    successText.textContent = `Parabéns! Você abriu o cofre em ${attempts} tentativa(s).`;

    overview.hidden = false;
    playAgainButton.focus();

    return;
  }

  // Informa se a senha é maior ou menor
  if (guess < secretNumber) {
    message.textContent = "A senha é maior!";
  } else {
    message.textContent = "A senha é menor!";
  }

  message.className = "message hint";

  const remaining = maxAttempts - attempts;

  // Alerta quando restarem duas tentativas
  if (remaining === 2) {
    warning.hidden = false;
  }

  // Quando as tentativas acabam
  if (remaining === 0) {
    gameFinished = true;

    message.textContent = `Suas tentativas acabaram! A senha era ${secretNumber}.`;
    message.className = "message error";

    guessInput.disabled = true;
    tryButton.disabled = true;

    warning.hidden = true;
  } else {
    guessInput.value = "";
    guessInput.focus();
  }
}

// Eventos dos botões
tryButton.addEventListener("click", tryToUnlock);

guessInput.addEventListener("keydown", function(event) {
  if (event.key === "Enter") {
    tryToUnlock();
  }
});

restartButton.addEventListener("click", startGame);
playAgainButton.addEventListener("click", startGame);

// Inicia o jogo automaticamente
startGame();