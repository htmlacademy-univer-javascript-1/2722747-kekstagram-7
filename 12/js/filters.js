import {renderPictures} from './pictures.js';

const RANDOM_PHOTOS_COUNT = 10;
const RENDER_DELAY = 500;
const filters = document.querySelector('.img-filters');
const filterForm = filters.querySelector('.img-filters__form');

const getRandomPhotos = (photos) => {
  const shuffled = photos.slice();

  for (let i = shuffled.length - 1; i > 0; i--) {
    const randomIndex = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[i]];
  }

  return shuffled.slice(0, RANDOM_PHOTOS_COUNT);
};

const initFilters = (photos) => {
  let timeoutId;

  const onFilterFormClick = (evt) => {
    const button = evt.target.closest('.img-filters__button');
    if (!button || button.classList.contains('img-filters__button--active')) {
      return;
    }

    filterForm.querySelector('.img-filters__button--active').classList.remove('img-filters__button--active');
    button.classList.add('img-filters__button--active');
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => {
      let filteredPhotos = photos;

      if (button.id === 'filter-random') {
        filteredPhotos = getRandomPhotos(photos);
      } else if (button.id === 'filter-discussed') {
        filteredPhotos = photos.slice().sort((first, second) => second.comments.length - first.comments.length);
      }

      renderPictures(filteredPhotos);
    }, RENDER_DELAY);
  };

  filters.classList.remove('img-filters--inactive');
  filterForm.addEventListener('click', onFilterFormClick);
};

export {initFilters};
