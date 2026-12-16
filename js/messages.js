import {isEscapeKey} from './util.js';

const showMessage = (type) => {
  const message = document.querySelector(`#${type}`).content.querySelector(`.${type}`).cloneNode(true);
  const button = message.querySelector(`.${type}__button`);

  const closeMessage = () => {
    message.remove();
    document.removeEventListener('keydown', onDocumentKeydown);
  };

  function onDocumentKeydown(evt) {
    if (isEscapeKey(evt)) {
      evt.preventDefault();
      closeMessage();
    }
  }

  const onMessageClick = (evt) => {
    if (evt.target === message) {
      closeMessage();
    }
  };

  button.addEventListener('click', closeMessage);
  message.addEventListener('click', onMessageClick);
  document.addEventListener('keydown', onDocumentKeydown);
  document.body.append(message);
};

const showLoadError = () => {
  const message = document.createElement('div');
  message.classList.add('data-error');
  message.textContent = 'Не удалось загрузить фотографии. Попробуйте обновить страницу.';
  document.body.append(message);
};

export {showMessage, showLoadError};
