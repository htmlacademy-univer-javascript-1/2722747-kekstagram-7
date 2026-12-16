import {resetScale} from './scale.js';
import {resetEffects} from './effects.js';
import {sendPhoto} from './api.js';
import {showMessage} from './messages.js';
import {isEscapeKey} from './util.js';

const form = document.querySelector('.img-upload__form');
const fileInput = form.querySelector('.img-upload__input');
const overlay = form.querySelector('.img-upload__overlay');
const closeButton = form.querySelector('.img-upload__cancel');
const hashtags = form.querySelector('.text__hashtags');
const description = form.querySelector('.text__description');
const submitButton = form.querySelector('.img-upload__submit');
const preview = form.querySelector('.img-upload__preview img');
const effectPreviews = form.querySelectorAll('.effects__preview');
const defaultPreview = preview.getAttribute('src');
let photoUrl;
const pristine = new Pristine(form, {
  classTo: 'img-upload__field-wrapper',
  errorTextParent: 'img-upload__field-wrapper',
  errorTextClass: 'text__error'
});

const getHashtags = (value) => value.trim() ? value.trim().split(/\s+/) : [];

pristine.addValidator(hashtags, (value) => getHashtags(value).every((tag) => /^#[a-zа-яё0-9]{1,19}$/i.test(tag)), 'Неверный хэш-тег');
pristine.addValidator(hashtags, (value) => getHashtags(value).length <= 5, 'Не больше пяти хэш-тегов');
pristine.addValidator(hashtags, (value) => {
  const tags = getHashtags(value).map((tag) => tag.toLowerCase());
  return new Set(tags).size === tags.length;
}, 'Хэш-теги не должны повторяться');
pristine.addValidator(description, (value) => value.length <= 140, 'Не больше 140 символов');

const closeForm = () => {
  overlay.classList.add('hidden');
  document.body.classList.remove('modal-open');
  form.reset();
  preview.src = defaultPreview;
  effectPreviews.forEach((effectPreview) => {
    effectPreview.style.backgroundImage = '';
  });
  if (photoUrl) {
    URL.revokeObjectURL(photoUrl);
    photoUrl = null;
  }
  resetScale();
  resetEffects();
  pristine.reset();
  document.removeEventListener('keydown', onDocumentKeydown);
};

function onDocumentKeydown(evt) {
  if (isEscapeKey(evt) && !document.querySelector('.error') && document.activeElement !== hashtags && document.activeElement !== description) {
    evt.preventDefault();
    closeForm();
  }
}

const onFileInputChange = () => {
  if (fileInput.files.length === 0) {
    return;
  }
  const file = fileInput.files[0];
  if (photoUrl) {
    URL.revokeObjectURL(photoUrl);
  }
  photoUrl = URL.createObjectURL(file);
  preview.src = photoUrl;
  effectPreviews.forEach((effectPreview) => {
    effectPreview.style.backgroundImage = `url("${photoUrl}")`;
  });
  overlay.classList.remove('hidden');
  document.body.classList.add('modal-open');
  document.addEventListener('keydown', onDocumentKeydown);
};

const onCloseButtonClick = () => closeForm();
const onFormSubmit = async (evt) => {
  evt.preventDefault();
  if (submitButton.disabled) {
    return;
  }
  pristine.reset();
  if (!pristine.validate()) {
    return;
  }
  pristine.reset();
  submitButton.disabled = true;
  try {
    await sendPhoto(new FormData(form));
    closeForm();
    showMessage('success');
  } catch (error) {
    showMessage('error');
  } finally {
    submitButton.disabled = false;
  }
};

fileInput.addEventListener('change', onFileInputChange);
closeButton.addEventListener('click', onCloseButtonClick);
form.addEventListener('submit', onFormSubmit);
