const DemoqaControllers = require("./controllers.js");

const controllers = new DemoqaControllers();

const ISBN = "9781449325862";

describe("demoqa API", () => {
  const userName = `user_${Date.now()}`;
  const password = "Test#12345";
  let userId;
  let token;

  afterAll(async () => {
    if (userId && token) {
      await controllers.deleteUser(userId, token);
    }
  });

  test("GET /BookStore/v1/Books", async () => {
    const response = await controllers.getAllBooks();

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
    const response = await controllers.getBookByIsbn(ISBN);

    expect(response.status).toBe(200);
    expect(response.data).toMatchObject({
      isbn: ISBN,
      title: "Git Pocket Guide",
      author: "Richard E. Silverman",
    });
  });

  test("POST /Account/v1/User", async () => {
    const response = await controllers.createUser(userName, password);

    expect(response.status).toBe(201);
    expect(response.data).toEqual({
      userID: expect.any(String),
      username: userName,
      books: [],
    });

    userId = response.data.userID;
  });

  test("POST /Account/v1/GenerateToken", async () => {
    const response = await controllers.generateToken(userName, password);

    expect(response.status).toBe(200);
    expect(response.data).toMatchObject({
      token: expect.any(String),
      status: "Success",
      result: "User authorized successfully.",
    });

    token = response.data.token;
  });

  test("POST /Account/v1/Authorized", async () => {
    const response = await controllers.isAuthorized(userName, password);

    expect(response.status).toBe(200);
    expect(response.data).toBe(true);
  });
});