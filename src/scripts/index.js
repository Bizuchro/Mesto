import { initialCards } from './cards.js';
import { createCard, deleteCard, likeCard } from './components/card.js';
import { openModalWindow, closeModalWindow, setCloseModalWindowEventListeners } from './components/modal.js';
import { enableValidation, clearValidation } from './components/validation.js';

const placesList = document.querySelector('.places__list');
const profileModal = document.querySelector('.popup_type_edit');
const cardModal = document.querySelector('.popup_type_new-card');
const imageModal = document.querySelector('.popup_type_image');
const avatarModal = document.querySelector('.popup_type_edit-avatar');
const profileForm = profileModal.querySelector('.popup__form');
const cardForm = cardModal.querySelector('.popup__form');
const avatarForm = avatarModal.querySelector('.popup__form');
const profileTitleInput = profileForm.querySelector('.popup__input_type_name');
const profileDescriptionInput = profileForm.querySelector('.popup__input_type_description');
const cardNameInput = cardForm.querySelector('.popup__input_type_card-name');
const cardLinkInput = cardForm.querySelector('.popup__input_type_url');
const avatarInput = avatarForm.querySelector('.popup__input_type_avatar');
const imageElement = imageModal.querySelector('.popup__image');
const imageCaption = imageModal.querySelector('.popup__caption');
const profileTitle = document.querySelector('.profile__title');
const profileDescription = document.querySelector('.profile__description');
const profileAvatar = document.querySelector('.profile__image');
const openProfileButton = document.querySelector('.profile__edit-button');
const openCardButton = document.querySelector('.profile__add-button');
const popups = document.querySelectorAll('.popup');

const validationSettings = {
  formSelector: '.popup__form',
  inputSelector: '.popup__input',
  submitButtonSelector: '.popup__button',
  inactiveButtonClass: 'popup__button_disabled',
  inputErrorClass: 'popup__input_type_error',
  errorClass: 'popup__error_visible',
  errorSelector: '.popup__error',
};

function handlePreviewPicture({ name, link }) {
  imageElement.src = link;
  imageElement.alt = name;
  imageCaption.textContent = name;
  openModalWindow(imageModal);
}

const cardHandlers = {
  onDelete: deleteCard,
  onLike: likeCard,
  onPreview: handlePreviewPicture,
};

function openProfileForm() {
  profileTitleInput.value = profileTitle.textContent;
  profileDescriptionInput.value = profileDescription.textContent;
  clearValidation(profileForm, validationSettings);
  openModalWindow(profileModal);
}

function openEmptyForm(formElement, modalWindow) {
  formElement.reset();
  clearValidation(formElement, validationSettings);
  openModalWindow(modalWindow);
}

function handleProfileFormSubmit(event) {
  event.preventDefault();
  if (!profileForm.checkValidity()) return;
  profileTitle.textContent = profileTitleInput.value;
  profileDescription.textContent = profileDescriptionInput.value;
  closeModalWindow(profileModal);
}

function handleCardFormSubmit(event) {
  event.preventDefault();
  if (!cardForm.checkValidity()) return;
  const cardData = { name: cardNameInput.value, link: cardLinkInput.value };
  placesList.prepend(createCard(cardData, cardHandlers));
  cardForm.reset();
  clearValidation(cardForm, validationSettings);
  closeModalWindow(cardModal);
}

function handleAvatarFormSubmit(event) {
  event.preventDefault();
  if (!avatarForm.checkValidity()) return;
  profileAvatar.style.backgroundImage = `url(${JSON.stringify(avatarInput.value)})`;
  avatarForm.reset();
  clearValidation(avatarForm, validationSettings);
  closeModalWindow(avatarModal);
}

openProfileButton.addEventListener('click', openProfileForm);
openCardButton.addEventListener('click', () => openEmptyForm(cardForm, cardModal));
profileAvatar.addEventListener('click', () => openEmptyForm(avatarForm, avatarModal));
profileForm.addEventListener('submit', handleProfileFormSubmit);
cardForm.addEventListener('submit', handleCardFormSubmit);
avatarForm.addEventListener('submit', handleAvatarFormSubmit);
popups.forEach(setCloseModalWindowEventListeners);
initialCards.forEach((cardData) => placesList.append(createCard(cardData, cardHandlers)));
enableValidation(validationSettings);
