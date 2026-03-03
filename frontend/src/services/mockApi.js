import { mockUsers, mockProducts, mockReviews, mockBids, mockMessages, mockStats } from '../data/mockData';

// Simulate network delay
const delay = (ms = 300) => new Promise(resolve => setTimeout(resolve, ms));

// Mock API Service
const mockApi = {
  // Auth
  async login(email, password) {
    await delay();
    const user = mockUsers.find(u => u.email === email);
    
    if (!user || password !== 'Password123') {
      throw new Error('Invalid credentials');
    }
    
    return {
      ...user,
      token: `mock_token_${user._id}_${Date.now()}`,
    };
  },

  async register(data) {
    await delay();
    const newUser = {
      _id: `user_${Date.now()}`,
      ...data,
      createdAt: new Date(),
    };
    return {
      ...newUser,
      token: `mock_token_${newUser._id}_${Date.now()}`,
    };
  },

  // Products
  async getProducts(params = {}) {
    await delay();
    let filtered = [...mockProducts];
    
    if (params.status) {
      filtered = filtered.filter(p => p.status === params.status);
    }
    
    if (params.category) {
      filtered = filtered.filter(p => p.category === params.category);
    }
    
    if (params.verified === 'true') {
      filtered = filtered.filter(p => p.status === 'approved');
    }
    
    const page = parseInt(params.page || 1);
    const limit = parseInt(params.limit || 10);
    const start = (page - 1) * limit;
    const end = start + limit;
    
    return {
      products: filtered.slice(start, end),
      currentPage: page,
      totalPages: Math.ceil(filtered.length / limit),
      total: filtered.length,
    };
  },

  async getProductById(id) {
    await delay();
    const product = mockProducts.find(p => p._id === id);
    if (!product) throw new Error('Product not found');
    
    const review = mockReviews.find(r => r.productId === id);
    return { product, review };
  },

  async createProduct(data) {
    await delay();
    const newProduct = {
      _id: `p${Date.now()}`,
      ...data,
      status: 'pending',
      createdAt: new Date(),
    };
    return newProduct;
  },

  // Bids
  async getBids(productId) {
    await delay();
    return mockBids.filter(b => b.productId === productId);
  },

  async createBid(productId, amount) {
    await delay();
    const newBid = {
      _id: `b${Date.now()}`,
      productId,
      buyerId: '3',
      amount,
      status: 'open',
      createdAt: new Date(),
    };
    return newBid;
  },

  // Reviews
  async createReview(productId, data) {
    await delay();
    const newReview = {
      _id: `r${Date.now()}`,
      productId,
      technicianId: '2',
      ...data,
      createdAt: new Date(),
    };
    return newReview;
  },

  // Admin
  async getStats() {
    await delay();
    return mockStats;
  },

  // Health
  async health() {
    await delay();
    return { status: 'OK', timestamp: new Date().toISOString() };
  },
};

export default mockApi;
