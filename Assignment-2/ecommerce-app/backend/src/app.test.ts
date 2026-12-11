import request from "supertest";
import mongoose from "mongoose";
import { MongoMemoryReplSet } from "mongodb-memory-server";
import { app } from "./app";
import { Product } from "./models/Product";
import { User } from "./models/User";
import { Order } from "./models/Order";

let mongo: MongoMemoryReplSet;

beforeAll(async () => {
  mongo = await MongoMemoryReplSet.create({ replSet: { count: 1 } });
  await mongoose.connect(mongo.getUri());
  process.env.JWT_SECRET = "test-secret-value";
});

afterAll(async () => {
  await mongoose.disconnect();
  await mongo.stop();
});

beforeEach(async () => {
  await Promise.all([Product.deleteMany({}), User.deleteMany({}), Order.deleteMany({})]);
});

const product = {
  name: "Test Product",
  description: "A product for API tests",
  price: 25.5,
  category: "Tests",
  stock: 5,
  imageUrl: "https://example.com/product.jpg",
};

async function register() {
  const response = await request(app).post("/api/users/register").send({
    name: "Test User",
    email: "test@example.com",
    password: "password123",
  });
  return response.body.data;
}

describe("Product API", () => {
  it("fetches all products", async () => {
    await Product.create(product);
    const response = await request(app).get("/api/products");
    expect(response.status).toBe(200);
    expect(response.body.data).toHaveLength(1);
  });

  it("fetches a product by ID", async () => {
    const created = await Product.create(product);
    const response = await request(app).get(`/api/products/${created._id}`);
    expect(response.status).toBe(200);
    expect(response.body.data.name).toBe(product.name);
  });

  it("creates a product with valid data", async () => {
    const auth = await register();
    const response = await request(app)
      .post("/api/products")
      .set("Authorization", `Bearer ${auth.token}`)
      .send(product);
    expect(response.status).toBe(201);
  });

  it("rejects invalid product data", async () => {
    const auth = await register();
    const response = await request(app)
      .post("/api/products")
      .set("Authorization", `Bearer ${auth.token}`)
      .send({ ...product, price: -1 });
    expect(response.status).toBe(400);
    expect(response.body.error).toBe("Validation failed");
    expect(await Product.countDocuments()).toBe(0);
  });

  it("requires a valid token to create products", async () => {
    const missing = await request(app).post("/api/products").send(product);
    const invalid = await request(app).post("/api/products")
      .set("Authorization", "Bearer invalid-token").send(product);
    expect(missing.status).toBe(401);
    expect(invalid.status).toBe(401);
    expect(await Product.countDocuments()).toBe(0);
  });
});

describe("User API", () => {
  it("registers a user", async () => {
    const response = await request(app).post("/api/users/register").send({
      name: "Test User",
      email: "test@example.com",
      password: "password123",
    });
    expect(response.status).toBe(201);
    expect(response.body.data.user).not.toHaveProperty("passwordHash");
  });

  it("rejects invalid registration data", async () => {
    const response = await request(app).post("/api/users/register").send({
      name: "A",
      email: "not-email",
      password: "short",
    });
    expect(response.status).toBe(400);
  });

  it("normalizes emails and rejects duplicate registrations", async () => {
    await register();
    const response = await request(app).post("/api/users/register").send({
      name: "Another User",
      email: "TEST@example.com",
      password: "password123",
    });
    expect(response.status).toBe(409);
    expect(await User.countDocuments()).toBe(1);
  });

  it("logs in with valid credentials without exposing the password", async () => {
    await register();
    const response = await request(app).post("/api/users/login").send({
      email: "TEST@example.com",
      password: "password123",
    });
    expect(response.status).toBe(200);
    expect(response.body.data.token).toEqual(expect.any(String));
    expect(response.body.data.user.email).toBe("test@example.com");
    expect(response.body.data.user).not.toHaveProperty("passwordHash");
  });

  it("rejects incorrect credentials and malformed login data", async () => {
    await register();
    const incorrect = await request(app).post("/api/users/login").send({
      email: "test@example.com",
      password: "wrong-password",
    });
    const invalid = await request(app).post("/api/users/login").send({
      email: "invalid",
      password: "",
    });
    expect(incorrect.status).toBe(401);
    expect(invalid.status).toBe(400);
  });
});

describe("Order API", () => {
  it("creates an order", async () => {
    const auth = await register();
    const created = await Product.create(product);
    const response = await request(app)
      .post("/api/orders")
      .set("Authorization", `Bearer ${auth.token}`)
      .send({ items: [{ productId: created._id.toString(), quantity: 2 }] });
    expect(response.status).toBe(201);
    expect(response.body.data.totalAmount).toBe(51);
    expect(response.body.data.items[0]).toMatchObject({ quantity: 2, unitPrice: 25.5 });
    expect((await Product.findById(created._id))?.stock).toBe(3);

    const fetched = await request(app)
      .get(`/api/orders/${response.body.data._id}`)
      .set("Authorization", `Bearer ${auth.token}`);
    expect(fetched.status).toBe(200);
    expect(fetched.body.data._id).toBe(response.body.data._id);
  });

  it("rejects insufficient stock", async () => {
    const auth = await register();
    const created = await Product.create({ ...product, stock: 1 });
    const response = await request(app)
      .post("/api/orders")
      .set("Authorization", `Bearer ${auth.token}`)
      .send({ items: [{ productId: created._id.toString(), quantity: 2 }] });
    expect(response.status).toBe(400);
    expect((await Product.findById(created._id))?.stock).toBe(1);
    expect(await Order.countDocuments()).toBe(0);
  });

  it("rolls back earlier stock updates when a later item is unavailable", async () => {
    const auth = await register();
    const available = await Product.create(product);
    const unavailable = await Product.create({ ...product, name: "Out of stock", stock: 0 });
    const response = await request(app)
      .post("/api/orders")
      .set("Authorization", `Bearer ${auth.token}`)
      .send({ items: [
        { productId: available._id.toString(), quantity: 2 },
        { productId: unavailable._id.toString(), quantity: 1 },
      ] });
    expect(response.status).toBe(400);
    expect((await Product.findById(available._id))?.stock).toBe(5);
    expect(await Order.countDocuments()).toBe(0);
  });

  it("rejects missing products without creating an order", async () => {
    const auth = await register();
    const response = await request(app).post("/api/orders")
      .set("Authorization", `Bearer ${auth.token}`)
      .send({ items: [{ productId: "507f1f77bcf86cd799439011", quantity: 1 }] });
    expect(response.status).toBe(404);
    expect(await Order.countDocuments()).toBe(0);
  });

  it.each([
    { items: [] },
    { items: [{ productId: "invalid", quantity: 1 }] },
    { items: [{ productId: "507f1f77bcf86cd799439011", quantity: 0 }] },
  ])("rejects invalid order input %#", async (input) => {
    const auth = await register();
    const response = await request(app).post("/api/orders")
      .set("Authorization", `Bearer ${auth.token}`).send(input);
    expect(response.status).toBe(400);
    expect(await Order.countDocuments()).toBe(0);
  });

  it("requires authentication for order creation and retrieval", async () => {
    expect((await request(app).post("/api/orders").send({ items: [] })).status).toBe(401);
    expect((await request(app).get("/api/orders/507f1f77bcf86cd799439011")).status).toBe(401);
  });

  it("rejects unauthorized order access", async () => {
    const first = await register();
    const created = await Product.create(product);
    const orderResponse = await request(app)
      .post("/api/orders")
      .set("Authorization", `Bearer ${first.token}`)
      .send({ items: [{ productId: created._id.toString(), quantity: 1 }] });

    const second = await request(app).post("/api/users/register").send({
      name: "Second User",
      email: "second@example.com",
      password: "password123",
    });
    const response = await request(app)
      .get(`/api/orders/${orderResponse.body.data._id}`)
      .set("Authorization", `Bearer ${second.body.data.token}`);
    expect(response.status).toBe(403);
  });

  it("returns correct error status codes", async () => {
    expect((await request(app).get("/api/products/not-an-id")).status).toBe(400);
    expect((await request(app).get("/api/products/507f1f77bcf86cd799439011")).status).toBe(404);
  });
});
