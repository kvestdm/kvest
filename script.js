const suspectNames = {
  zombie: "ЗОМБИ",
  creeper: "КРИПЕР",
  skeleton: "СКЕЛЕТ",
  villager: "ЖИТЕЛЬ"
};

const cards = [...document.querySelectorAll(".suspect-card")];
const selectedName = document.getElementById("selectedName");
const checkButton = document.getElementById("checkButton");
const hintButton = document.getElementById("hintButton");
const hintPanel = document.getElementById("hintPanel");
const feedback = document.getElementById("feedback");
const successScreen = document.getElementById("successScreen");
const restartButton = document.getElementById("restartButton");
const flashOverlay = document.getElementById("flashOverlay");

let selectedSuspect = null;
let wrongAttempts = 0;

cards.forEach((card) => {
  card.addEventListener("click", () => {
    cards.forEach((item) => item.classList.remove("selected", "wrong"));

    selectedSuspect = card.dataset.suspect;
    card.classList.add("selected");

    selectedName.textContent = suspectNames[selectedSuspect];
    checkButton.disabled = false;
    feedback.textContent = "";
    feedback.className = "feedback";
  });
});

checkButton.addEventListener("click", () => {
  if (!selectedSuspect) return;

  if (selectedSuspect === "skeleton") {
    showSuccess();
    return;
  }

  wrongAttempts += 1;
  const selectedCard = document.querySelector(
    `.suspect-card[data-suspect="${selectedSuspect}"]`
  );

  selectedCard.classList.add("wrong");
  flashOverlay.classList.remove("active");
  void flashOverlay.offsetWidth;
  flashOverlay.classList.add("active");

  feedback.className = "feedback feedback--error";
  feedback.textContent =
    wrongAttempts >= 2
      ? "Ловушка! В этом варианте правдивых показаний не одно. Проверь каждую фразу."
      : "Доступ запрещён. Условие «правду говорит только один» не выполняется.";

  if (navigator.vibrate) {
    navigator.vibrate([80, 40, 80]);
  }
});

hintButton.addEventListener("click", () => {
  hintPanel.hidden = !hintPanel.hidden;
  hintButton.textContent = hintPanel.hidden
    ? "ПОЛУЧИТЬ ПОДСКАЗКУ"
    : "СКРЫТЬ ПОДСКАЗКУ";
});

restartButton.addEventListener("click", () => {
  selectedSuspect = null;
  wrongAttempts = 0;

  cards.forEach((card) => card.classList.remove("selected", "wrong"));
  selectedName.textContent = "НИКТО";
  checkButton.disabled = true;
  feedback.textContent = "";
  feedback.className = "feedback";
  hintPanel.hidden = true;
  hintButton.textContent = "ПОЛУЧИТЬ ПОДСКАЗКУ";
  successScreen.hidden = true;

  document.querySelector(".hero").scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
});

function showSuccess() {
  feedback.className = "feedback feedback--success";
  feedback.textContent = "Ответ принят. Портал восстанавливается...";

  cards.forEach((card) => {
    card.disabled = true;
  });
  checkButton.disabled = true;
  hintButton.disabled = true;

  setTimeout(() => {
    document.querySelector(".control-panel").hidden = true;
    hintPanel.hidden = true;
    document.querySelector(".suspects").hidden = true;
    document.querySelector(".rules").hidden = true;
    successScreen.hidden = false;

    successScreen.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });

    if (navigator.vibrate) {
      navigator.vibrate([60, 50, 120]);
    }
  }, 900);
}
