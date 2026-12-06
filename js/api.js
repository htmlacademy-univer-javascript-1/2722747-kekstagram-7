const SERVER_URL = 'https://29.javascript.htmlacademy.pro/kekstagram';

const getPhotos = async () => {
  const response = await fetch(`${SERVER_URL}/data`);
  if (!response.ok) {
    throw new Error('Не удалось загрузить фотографии');
  }
  return response.json();
};

const sendPhoto = async (formData) => {
  const response = await fetch(SERVER_URL, {
    method: 'POST',
    body: formData
  });
  if (!response.ok) {
    throw new Error('Не удалось отправить фотографию');
  }
};

export {getPhotos, sendPhoto};
