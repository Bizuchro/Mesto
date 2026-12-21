let openedModal = null;

function handleEscUp(event) {
  if (event.key === 'Escape' && openedModal) {
    closeModalWindow(openedModal);
  }
}

export function openModalWindow(modalWindow) {
  openedModal = modalWindow;
  modalWindow.classList.add('popup_is-opened');
  document.addEventListener('keydown', handleEscUp);
}

export function closeModalWindow(modalWindow) {
  modalWindow.classList.remove('popup_is-opened');
  openedModal = null;
  document.removeEventListener('keydown', handleEscUp);
}

export function setCloseModalWindowEventListeners(modalWindow) {
  const closeButton = modalWindow.querySelector('.popup__close');
  closeButton.addEventListener('click', () => closeModalWindow(modalWindow));
  modalWindow.addEventListener('click', (event) => {
    if (event.target === modalWindow) closeModalWindow(modalWindow);
  });
}
