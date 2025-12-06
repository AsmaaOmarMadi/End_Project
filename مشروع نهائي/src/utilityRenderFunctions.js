// src/utilityRenderFunctions.js
export function renderCardSet(cardSets) {
  const container = document.querySelector('.cardSetContainer');
  container.innerHTML = '';
  cardSets.forEach(set => {
    set.cards.forEach(card => {
      const cardElement = document.createElement('div');
      cardElement.classList.add('card');
      cardElement.innerHTML = `<p>${card.question}</p><p>${card.answer}</p>`;
      container.appendChild(cardElement);
    });
  });
}

export function showError(element, message) {
  element.textContent = message;
}
