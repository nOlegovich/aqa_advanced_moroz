const axios = require("axios");

const BASE_URL = "https://demoqa.com";
const ISBN = "9781449325862";

describe("demoqa API", () => {
  const userName = `user_${Date.now()}`;
  const password = "Test#12345";
  let userId;
  let token;



  afterAll(async () => {
    if (userId && token) {
      await axios.delete(`${BASE_URL}/Account/v1/User/${userId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
    }
  });

  
  test("GET /BookStore/v1/Books", async () => {
    const response = await axios.get(`${BASE_URL}/BookStore/v1/Books`);

    expect(response.status).toBe(200);
    expect(Array.isArray(response.data.books)).toBe(true);
    expect(response.data.books.length).toBeGreaterThan(0);
    expect(response.data.books[0]).toEqual({
      isbn: expect.any(String),
      title: expect.any(String),
      subTitle: expect.any(String),
      author: expect.any(String),
      publish_date: expect.any(String),
      publisher: expect.any(String),
      pages: expect.any(Number),
      description: expect.any(String),
      website: expect.any(String),
    });
  });


  test("GET /BookStore/v1/Book", async () => {
    const response = await axios.get(`${BASE_URL}/BookStore/v1/Book`, {
      params: { ISBN: ISBN },
    });

    expect(response.status).toBe(200);
    expect(response.data).toMatchObject({
      isbn: ISBN,
      title: "Git Pocket Guide",
      author: "Richard E. Silverman",
    });
  });



  test("POST /Account/v1/User", async () => {
    const response = await axios.post(`${BASE_URL}/Account/v1/User`, {
      userName,
      password,
    });

    expect(response.status).toBe(201);
    expect(response.data).toEqual({
      userID: expect.any(String),
      username: userName,
      books: [],
    });

    userId = response.data.userID;
  });


  test("POST /Account/v1/GenerateToken", async () => {
    const response = await axios.post(`${BASE_URL}/Account/v1/GenerateToken`, {
      userName,
      password,
    });

    expect(response.status).toBe(200);
    expect(response.data).toMatchObject({
      token: expect.any(String),
      status: "Success",
      result: "User authorized successfully.",
    });

    token = response.data.token;
  });

  
  test("POST /Account/v1/Authorized", async () => {
    const response = await axios.post(`${BASE_URL}/Account/v1/Authorized`, {
      userName,
      password,
    });

    expect(response.status).toBe(200);
    expect(response.data).toBe(true);
  });
});