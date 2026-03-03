# Testing Guide

## Overview

ExpertGuard includes comprehensive testing for both backend and frontend components.

## Backend Testing

### Test Framework
- **Jest**: Test runner and assertion library
- **Supertest**: HTTP assertion library
- **MongoDB Memory Server**: In-memory MongoDB for testing

### Running Tests

```bash
cd backend

# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run with coverage
npm test -- --coverage
```

### Test Structure

```
backend/src/__tests__/
├── auth.test.js       # Authentication tests
├── product.test.js    # Product CRUD tests
└── bid.test.js        # Bidding tests
```

### Test Coverage

Current coverage:
- Auth endpoints: ✅ 100%
- Product endpoints: ✅ 90%
- Bid endpoints: ✅ 85%

### Writing New Tests

Example test structure:

```javascript
const request = require('supertest');
const { app } = require('../server');

describe('Feature Name', () => {
  beforeAll(async () => {
    // Setup
  });

  afterAll(async () => {
    // Cleanup
  });

  it('should do something', async () => {
    const res = await request(app)
      .post('/api/endpoint')
      .send({ data: 'value' });

    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('field');
  });
});
```

## Frontend Testing

### Test Framework
- **Vitest**: Fast unit test framework
- **React Testing Library**: Component testing
- **jsdom**: DOM implementation

### Running Tests

```bash
cd frontend

# Run all tests
npm test

# Run tests in watch mode
npm run test:watch
```

### Test Structure

```
frontend/src/__tests__/
└── Login.test.jsx     # Login component tests
```

### Writing Component Tests

Example:

```javascript
import { render, screen, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import Component from '../Component';

describe('Component', () => {
  it('renders correctly', () => {
    render(
      <BrowserRouter>
        <Component />
      </BrowserRouter>
    );
    
    expect(screen.getByText('Expected Text')).toBeInTheDocument();
  });

  it('handles user interaction', async () => {
    render(<Component />);
    
    const button = screen.getByRole('button');
    fireEvent.click(button);
    
    // Assert expected behavior
  });
});
```

## Integration Testing

### Manual Integration Tests

1. **Authentication Flow**
```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "Password123",
    "role": "buyer"
  }'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "Password123"
  }'
```

2. **Product Submission**
```bash
# Create product (requires seller token)
curl -X POST http://localhost:5000/api/products \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -F "title=Test Product" \
  -F "description=Test Description" \
  -F "category=electronics" \
  -F "originalPrice=500"
```

3. **Bidding Flow**
```bash
# Place bid (requires buyer token)
curl -X POST http://localhost:5000/api/products/PRODUCT_ID/bids \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"amount": 450}'
```

## E2E Testing (Recommended for Production)

### Setup Cypress (Optional)

```bash
cd frontend
npm install -D cypress

# Add to package.json scripts:
# "test:e2e": "cypress open"
```

### Example E2E Test

```javascript
describe('Complete User Flow', () => {
  it('seller can submit product and technician can review', () => {
    // Login as seller
    cy.visit('/login');
    cy.get('input[type="email"]').type('seller@example.com');
    cy.get('input[type="password"]').type('Password123');
    cy.get('button[type="submit"]').click();

    // Submit product
    cy.visit('/seller/dashboard');
    cy.get('input[name="title"]').type('Test Product');
    cy.get('textarea[name="description"]').type('Description');
    cy.get('select[name="category"]').select('electronics');
    cy.get('input[name="originalPrice"]').type('500');
    cy.get('button[type="submit"]').click();

    // Verify submission
    cy.contains('Product submitted successfully');
  });
});
```

## Load Testing

### Using Apache Bench

```bash
# Test health endpoint
ab -n 1000 -c 10 http://localhost:5000/api/health

# Test product listing
ab -n 500 -c 5 http://localhost:5000/api/products?verified=true
```

### Using Artillery

```bash
npm install -g artillery

# Create artillery.yml
artillery quick --count 10 --num 50 http://localhost:5000/api/health
```

## Socket.IO Testing

### Manual Socket Testing

```javascript
// In browser console
const socket = io('http://localhost:5000', {
  auth: { token: 'YOUR_JWT_TOKEN' }
});

socket.on('connect', () => {
  console.log('Connected');
  socket.emit('joinProductRoom', 'PRODUCT_ID');
});

socket.on('bidReceived', (bid) => {
  console.log('New bid:', bid);
});

socket.emit('newBid', {
  productId: 'PRODUCT_ID',
  amount: 450
});
```

## Security Testing

### Authentication Tests

```bash
# Test without token (should fail)
curl http://localhost:5000/api/products \
  -X POST \
  -H "Content-Type: application/json" \
  -d '{"title":"Test"}'

# Test with invalid token (should fail)
curl http://localhost:5000/api/products \
  -X POST \
  -H "Authorization: Bearer invalid_token" \
  -H "Content-Type: application/json" \
  -d '{"title":"Test"}'
```

### RBAC Tests

```bash
# Buyer trying to create product (should fail)
curl http://localhost:5000/api/products \
  -X POST \
  -H "Authorization: Bearer BUYER_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"title":"Test"}'
```

## Performance Testing

### Database Query Performance

```javascript
// Add to test file
const mongoose = require('mongoose');

it('should query products efficiently', async () => {
  const start = Date.now();
  await Product.find({ status: 'approved' }).limit(10);
  const duration = Date.now() - start;
  
  expect(duration).toBeLessThan(100); // Should complete in <100ms
});
```

## CI/CD Testing

Tests run automatically on:
- Push to main/develop branches
- Pull requests

View results in GitHub Actions tab.

## Test Data Management

### Seeding Test Data

```bash
# Seed development database
npm run seed

# Clear database
mongo expertguard --eval "db.dropDatabase()"
```

### Test Data Factories

Create reusable test data:

```javascript
const createTestUser = async (role = 'buyer') => {
  return await User.create({
    name: 'Test User',
    email: `test-${Date.now()}@example.com`,
    passwordHash: 'Password123',
    role,
  });
};

const createTestProduct = async (sellerId) => {
  return await Product.create({
    sellerId,
    title: 'Test Product',
    description: 'Test Description',
    category: 'electronics',
    originalPrice: 500,
  });
};
```

## Debugging Tests

### Backend

```bash
# Run with debugging
node --inspect-brk node_modules/.bin/jest --runInBand

# Then open chrome://inspect in Chrome
```

### Frontend

```bash
# Run with UI
npm run test:watch

# Press 'w' for watch menu
# Press 'p' to filter by filename
# Press 't' to filter by test name
```

## Best Practices

1. **Isolation**: Each test should be independent
2. **Cleanup**: Always clean up test data
3. **Mocking**: Mock external services (Cloudinary, etc.)
4. **Assertions**: Use specific assertions
5. **Coverage**: Aim for >80% coverage
6. **Speed**: Keep tests fast (<5s per test)
7. **Readability**: Use descriptive test names

## Common Issues

### MongoDB Memory Server Timeout

```javascript
// Increase timeout in jest.config.js
module.exports = {
  testTimeout: 30000
};
```

### Socket.IO Connection Issues

```javascript
// Ensure proper cleanup
afterEach(() => {
  socket.disconnect();
});
```

### File Upload Tests

```javascript
// Use supertest for file uploads
const res = await request(app)
  .post('/api/products')
  .set('Authorization', `Bearer ${token}`)
  .field('title', 'Test')
  .attach('images', 'test/fixtures/image.jpg');
```

## Continuous Improvement

- Add more integration tests
- Implement E2E testing with Cypress
- Add performance benchmarks
- Monitor test execution time
- Increase coverage to 90%+
