const cardTemplate = document.querySelector('#card-template');

export function likeCard(likeButton) {
  likeButton.classList.toggle('card__like-button_is-active');
}

export function deleteCard(cardElement) {
  cardElement.remove();
}

function getTemplate() {
  return cardTemplate.content.querySelector('.card').cloneNode(true);
}

export function createCard(cardData, { onDelete, onLike, onPreview }) {
  const cardElement = getTemplate();
  const cardImage = cardElement.querySelector('.card__image');
  const cardTitle = cardElement.querySelector('.card__title');
  const likeButton = cardElement.querySelector('.card__like-button');
  const deleteButton = cardElement.querySelector('.card__control-button_type_delete');

  cardImage.src = cardData.link;
  cardImage.alt = cardData.name;
  cardTitle.textContent = cardData.name;
  likeButton.addEventListener('click', () => onLike(likeButton));
  deleteButton.addEventListener('click', () => onDelete(cardElement));
  cardImage.addEventListener('click', () => onPreview(cardData));

  return cardElement;
}
