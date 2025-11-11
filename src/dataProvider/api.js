class Api {
  constructor({ baseUrl, headers }) {
    this._baseUrl = baseUrl;
    this._headers = headers;
  }

    getAllCards() {
    return fetch(`${this._baseUrl}/getAllcards`, {
        headers: this._headers,
    }).then(this._handleServerResponse);
    }
}

const api = new Api({
  baseUrl: 'https://api-9b-fji7.onrender.com/',
  headers: {
    "ContentType": "application/json",
  },
});

export default api;