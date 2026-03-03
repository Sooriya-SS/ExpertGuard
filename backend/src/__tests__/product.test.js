const request = require('supertest');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
const { app } = require('../server');
const User = require('../models/User');
const Product = require('../models/Product');

let mongoServer;
let sellerToken;
let sellerId;

beforeAll(async () => {
  mongoServer = await MongoMemoryServer.create();
  const mongoUri = mongoServer.getUri();
  await mongoose.connect(mongoUri);

  const sellerRes = await request(app)
    .post('/api/auth/register')
    .send({
      name: 'Seller User',
      email: 'seller@test.com',
      password: 'Password123',
      role: 'seller',
    });

  sellerToken = sellerRes.body.token;
  sellerId = sellerRes.body._id;
});

afterAll(async () => {
  await mongoose.disconnect();
  await mongoServer.stop();
});

afterEach(async () => {
  await Product.deleteMany({});
});

describe('Product API', () => {
  describe('POST /api/products', () => {
    it('should create a product as seller', async () => {
      const res = await request(app)
        .post('/api/products')
        .set('Authorization', `Bearer ${sellerToken}`)
        .send({
          title: 'Test Product',
          description: 'Test Description',
          category: 'electronics',
          originalPrice: 500,
        });

      expect(res.statusCode).toBe(201);
      expect(res.body.title).toBe('Test Product');
      expect(res.body.status).toBe('pending');
    });

    it('should not create product without auth', async () => {
      const res = await request(app)
        .post('/api/products')
        .send({
          title: 'Test Product',
          description: 'Test Description',
          category: 'electronics',
          originalPrice: 500,
        });

      expect(res.statusCode).toBe(401);
    });
  });

  describe('GET /api/products', () => {
    it('should get all products', async () => {
      await Product.create({
        sellerId,
        title: 'Product 1',
        description: 'Description 1',
        category: 'electronics',
        originalPrice: 100,
      });

      const res = await request(app).get('/api/products');

      expect(res.statusCode).toBe(200);
      expect(res.body.products).toHaveLength(1);
    });

    it('should filter products by status', async () => {
      await Product.create({
        sellerId,
        title: 'Approved Product',
        description: 'Description',
        category: 'electronics',
        originalPrice: 100,
        status: 'approved',
      });

      const res = await request(app).get('/api/products?status=approved');

      expect(res.statusCode).toBe(200);
      expect(res.body.products).toHaveLength(1);
      expect(res.body.products[0].status).toBe('approved');
    });
  });
});
