const CONFIG = {
  pergunta: "Qual o nome do jogador que eu perguntei se seria bom no meu Time?",
  respostasAceitas: [
    "Adriano"
  ],
  dica: "Não precisa! Confio no seu potencial ;)",
  mensagensErro: [
    "Segurança barrou na porta! Tenta de novo.",
    "Ainda não é isso... puxa pela memória!",
    "Quase! Dá uma olhada na dica ali embaixo se precisar."
  ]
};

const questionText = document.getElementById("questionText");
const hintText = document.getElementById("hintText");
const hintBtn = document.getElementById("hintBtn");
const authForm = document.getElementById("authForm");
const answerInput = document.getElementById("answerInput");
const feedbackMsg = document.getElementById("feedbackMsg");
const cardContainer = document.getElementById("cardContainer");
const authSection = document.getElementById("authSection");
const unlockedSection = document.getElementById("unlockedSection");
const statusDot = document.getElementById("statusDot");
const badgeStatus = document.getElementById("badgeStatus");

let tentativas = 0;

questionText.textContent = CONFIG.pergunta;
hintText.textContent = CONFIG.dica;

function normalizarTexto(texto) {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

hintBtn.addEventListener("click", () => {
  hintText.style.display = "block";
  hintBtn.style.display = "none";
});

authForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const respostaUsuario = normalizarTexto(answerInput.value);

  const acertou = CONFIG.respostasAceitas.some(
    (resp) => normalizarTexto(resp) === respostaUsuario
  );

  if (acertou) {
    feedbackMsg.textContent = "";
    statusDot.classList.add("unlocked");
    badgeStatus.textContent = "Acesso Liberado // VIP";
    badgeStatus.style.color = "#86efac";

    authSection.style.display = "none";
    unlockedSection.style.display = "block";

    localStorage.setItem("backstage_unlocked", "true");
  } else {
    const msg = CONFIG.mensagensErro[tentativas % CONFIG.mensagensErro.length];
    tentativas++;

    feedbackMsg.textContent = msg;
    feedbackMsg.className = "feedback error";

    cardContainer.classList.remove("shake");
    void cardContainer.offsetWidth;
    cardContainer.classList.add("shake");
    answerInput.focus();
  }
});

document.getElementById("enterStageBtn").addEventListener("click", () => {
  window.location.href = "palco.html";
});