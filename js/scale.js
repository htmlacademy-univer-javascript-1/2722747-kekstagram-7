const MIN_SCALE = 25;
const MAX_SCALE = 100;
const SCALE_STEP = 25;

const scaleValue = document.querySelector('.scale__control--value');
const smallerButton = document.querySelector('.scale__control--smaller');
const biggerButton = document.querySelector('.scale__control--bigger');
const preview = document.querySelector('.img-upload__preview img');

const setScale = (value) => {
  scaleValue.value = `${value}%`;
  preview.style.transform = `scale(${value / MAX_SCALE})`;
};

const onSmallerButtonClick = () => setScale(Math.max(MIN_SCALE, parseInt(scaleValue.value, 10) - SCALE_STEP));
const onBiggerButtonClick = () => setScale(Math.min(MAX_SCALE, parseInt(scaleValue.value, 10) + SCALE_STEP));
const resetScale = () => setScale(MAX_SCALE);

smallerButton.addEventListener('click', onSmallerButtonClick);
biggerButton.addEventListener('click', onBiggerButtonClick);

export {resetScale};
