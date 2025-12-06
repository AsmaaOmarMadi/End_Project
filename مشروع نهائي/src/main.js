// ------------------------------
// PAGE NAVIGATION
// ------------------------------
const pages = {
  home: document.getElementById("homePage"),
  cardSet: document.getElementById("cardSetPage"),
  about: document.getElementById("aboutPage"),
};

function showPage(page) {
  Object.values(pages).forEach((p) => p.classList.remove("active"));
  pages[page].classList.add("active");
}

document.getElementById("navHome").onclick = () => showPage("home");
document.getElementById("navCardSet").onclick = () => showPage("cardSet");
document.getElementById("navAbout").onclick = () => showPage("about");

// ------------------------------
// FLASHCARD STORAGE
// ------------------------------
let sets = JSON.parse(localStorage.getItem("sets")) || {};

function saveSets() {
  localStorage.setItem("sets", JSON.stringify(sets));
}

// ------------------------------
// CREATE SET
// ------------------------------
const createSetForm = document.getElementById("createSetForm");
const setNameInput = document.getElementById("setNameInput");
const cardSetContainer = document.querySelector("[data-cy='card-set-container']");
const setError = document.querySelector("[data-cy='set-error']");

createSetForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = setNameInput.value.trim();

  if (!name) {
    setError.textContent = "Set name is required.";
    return;
  }

  if (sets[name]) {
    setError.textContent = "This set already exists.";
    return;
  }

  sets[name] = [];
  saveSets();
  setNameInput.value = "";
  setError.textContent = "";

  renderSets();
});

// ------------------------------
// ADD CARD
// ------------------------------
const addCardForm = document.getElementById("addCardForm");
const cardQuestionInput = document.getElementById("cardQuestionInput");
const cardAnswerInput = document.getElementById("cardAnswerInput");
const cardError = document.querySelector("[data-cy='card-error']");
const cardsContainer = document.querySelector("[data-cy='cards-container']");

addCardForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const question = cardQuestionInput.value.trim();
  const answer = cardAnswerInput.value.trim();

  if (!question || !answer) {
    cardError.textContent = "Both question and answer are required.";
    return;
  }

  const currentSet = Object.keys(sets)[0];
  if (!currentSet) {
    cardError.textContent = "Create a set first.";
    return;
  }

  sets[currentSet].push({ question, answer });
  saveSets();

  cardQuestionInput.value = "";
  cardAnswerInput.value = "";
  cardError.textContent = "";

  renderCards(currentSet);
});

// ------------------------------
// RENDER SETS
// ------------------------------
function renderSets() {
  cardSetContainer.innerHTML = "";

  Object.keys(sets).forEach((setName) => {
    const div = document.createElement("div");
    div.className = "card-set";
    div.textContent = `${setName} (${sets[setName].length} cards)`;

    div.onclick = () => renderCards(setName);

    cardSetContainer.appendChild(div);
  });
}

// ------------------------------
// RENDER CARDS
// ------------------------------
function renderCards(setName) {
  cardsContainer.innerHTML = "";

  sets[setName].forEach((card) => {
    const div = document.createElement("div");
    div.className = "card";
    div.innerHTML = `<strong>Q:</strong> ${card.question}<br><strong>A:</strong> ${card.answer}`;
    cardsContainer.appendChild(div);
  });
}

// Load page
renderSets();
