const request = require('supertest');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
const { app } = require('../server');
const User = require('../models/User');
const Product = require('../models/Product');
const Bid = require('../models/Bid');

let mongoServer;
let buyerToken;
let sellerId;
let productId;

beforeAll(async () => {
  mongoServer = await MongoMemoryServer.create();
  const mongoUri = mongoServer.getUri();
  await mongoose.connect(mongoUri);

  const sellerRes = await request(app)
    .post('/api/auth/register')
    .send({
      name: 'Seller',
      email: 'seller@test.com',
      password: 'Password123',
      role: 'seller',
    });
  sellerId = sellerRes.body._id;

  const buyerRes = await request(app)
    .post('/api/auth/register')
    .send({
      name: 'Buyer',
      email: 'buyer@test.com',
      password: 'Password123',
      role: 'buyer',
    });
  buyerToken = buyerRes.body.token;

  const product = await Product.create({
    sellerId,
    title: 'Test Product',
    description: 'Description',
    category: 'electronics',
    originalPrice: 500,
    status: 'approved',
  });
  productId = product._id;
});

afterAll(async () => {
  await mongoose.disconnect();
  await mongoServer.stop();
});

afterEach(async () => {
  await Bid.deleteMany({});
});

describe('Bid API', () => {
  describe('POST /api/products/:id/bids', () => {
    it('should create a bid as buyer', async () => {
      const res = await request(app)
        .post(`/api/products/${productId}/bids`)
        .set('Authorization', `Bearer ${buyerToken}`)
        .send({ amount: 450 });

      expect(res.statusCode).toBe(201);
      expect(res.body.amount).toBe(450);
      expect(res.body.status).toBe('open');
    });

    it('should not allow bid lower than highest bid', async () => {
      await Bid.create({
        productId,
        buyerId: sellerId,
        amount: 450,
      });

      const res = await request(app)
        .post(`/api/products/${productId}/bids`)
        .set('Authorization', `Bearer ${buyerToken}`)
        .send({ amount: 400 });

      expect(res.statusCode).toBe(400);
    });
  });

  describe('GET /api/products/:id/bids', () => {
    it('should get all bids for a product', async () => {
      await Bid.create({
        productId,
        buyerId: sellerId,
        amount: 450,
      });

      const res = await request(app).get(`/api/products/${productId}/bids`);

      expect(res.statusCode).toBe(200);
      expect(res.body).toHaveLength(1);
    });
  });
});
