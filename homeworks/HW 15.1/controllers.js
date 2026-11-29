const axios = require("axios");

const BASE_URL = "https://demoqa.com";

module.exports = class DemoqaControllers {
  async getAllBooks() {
    return axios.get(`${BASE_URL}/BookStore/v1/Books`);
  }

  async getBookByIsbn(isbn) {
    return axios.get(`${BASE_URL}/BookStore/v1/Book`, {
      params: { ISBN: isbn },
    });
  }

  async createUser(userName, password) {
    return axios.post(`${BASE_URL}/Account/v1/User`, {
      userName,
      password,
    });
  }

  async generateToken(userName, password) {
    return axios.post(`${BASE_URL}/Account/v1/GenerateToken`, {
      userName,
      password,
    });
  }

  async isAuthorized(userName, password) {
    return axios.post(`${BASE_URL}/Account/v1/Authorized`, {
      userName,
      password,
    });
  }


  

  async deleteUser(userId, token) {
    return axios.delete(`${BASE_URL}/Account/v1/User/${userId}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
  }
};