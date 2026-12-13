import {getPhotos} from './api.js';
import {renderPictures} from './pictures.js';
import {showLoadError} from './messages.js';
import {initFilters} from './filters.js';
import './form.js';

getPhotos().then((photos) => {
  renderPictures(photos);
  initFilters(photos);
}).catch(showLoadError);
