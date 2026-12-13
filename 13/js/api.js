const SERVER_URL = 'https://29.javascript.htmlacademy.pro/kekstagram';

const request = async (url, options) => {
  const response = await fetch(url, options);
  if (!response.ok) {
    throw new Error('Ошибка запроса');
  }
  return response;
};

const getPhotos = async () => (await request(`${SERVER_URL}/data`)).json();

const sendPhoto = (formData) => request(SERVER_URL, {method: 'POST', body: formData});

export {getPhotos, sendPhoto};
