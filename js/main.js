import {getPhotos} from './api.js';
import {renderPictures} from './pictures.js';
import {showLoadError} from './messages.js';
import './form.js';

getPhotos().then(renderPictures).catch(showLoadError);
