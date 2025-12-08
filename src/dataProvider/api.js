class Api {
  constructor({ baseUrl, headers }) {
    this._baseUrl = baseUrl;
    this._headers = headers;
  }

  _handle(res) {
    if (res.ok) return res.json();
    return Promise.reject(`Error ${res.status}`);
  }

  getAllCards() {
    return fetch(`${this._baseUrl}/getAllCards`).then(this._handle);
  }

  createCard(data) {
    return fetch(`${this._baseUrl}/createCard`, {
      method: "POST",
      headers: this._headers,
      body: JSON.stringify(data)
    }).then(this._handle);
  }

  deleteCard(id) {
    return fetch(`${this._baseUrl}/deleteCard/${id}`, {
      method: "DELETE",
    }).then(this._handle);
  }

  likeCard(id, action) {
    return fetch(`${this._baseUrl}/likeCard/${id}`, {
      method: "PUT",
      headers: this._headers,
      body: JSON.stringify({ action })
    }).then(this._handle);
  }
}

const api = new Api({
  baseUrl: "https://api-9b-fji7.onrender.com",
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;
