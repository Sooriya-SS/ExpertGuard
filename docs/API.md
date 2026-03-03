# ExpertGuard API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication
All protected routes require a JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

## Endpoints

### Authentication

#### Register
```http
POST /auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "Password123",
  "role": "buyer|seller|technician",
  "phone": "+1234567890"
}
```

#### Login
```http
POST /auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "Password123"
}
```

### Products

#### Create Product (Seller only)
```http
POST /products
Authorization: Bearer <token>
Content-Type: multipart/form-data

title: "Product Title"
description: "Product Description"
category: "electronics"
originalPrice: 500
images: [file1, file2]
```

#### Get All Products
```http
GET /products?status=approved&category=electronics&page=1&limit=10
```

#### Get Product by ID
```http
GET /products/:id
```

#### Update Product Status (Technician/Admin only)
```http
PATCH /products/:id/status
Authorization: Bearer <token>
Content-Type: application/json

{
  "status": "approved|rejected",
  "rejectionReason": "Optional reason"
}
```

### Reviews

#### Create Review (Technician only)
```http
POST /products/:id/review
Authorization: Bearer <token>
Content-Type: multipart/form-data

reportText: "Technical review report"
suggestedPrice: 450
verifiedImages: [file1, file2]
```

#### Get Review by Product
```http
GET /products/:id/review
```

### Bids

#### Create Bid (Buyer only)
```http
POST /products/:id/bids
Authorization: Bearer <token>
Content-Type: application/json

{
  "amount": 450
}
```

#### Get Bids for Product
```http
GET /products/:id/bids
```

#### Accept Bid (Seller only)
```http
PATCH /bids/:bidId/accept
Authorization: Bearer <token>
```

### Users

#### Get User by ID
```http
GET /users/:id
Authorization: Bearer <token>
```

#### Update User
```http
PATCH /users/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Updated Name",
  "phone": "+1234567890"
}
```

### Admin

#### Get Statistics (Admin only)
```http
GET /admin/stats
Authorization: Bearer <token>
```

### Health Check
```http
GET /health
```

## Socket.IO Events

### Client to Server

- `joinProductRoom(productId)` - Join a product's room
- `leaveProductRoom(productId)` - Leave a product's room
- `newMessage({ productId, text })` - Send a message
- `newBid({ productId, amount })` - Place a bid
- `acceptBid({ bidId, productId })` - Accept a bid

### Server to Client

- `previousMessages(messages)` - Receive chat history
- `messageReceived(message)` - New message received
- `bidReceived(bid)` - New bid received
- `bidAccepted({ bidId, productId })` - Bid was accepted
- `purchaseComplete({ bidId, productId, buyerId })` - Purchase completed
- `error({ message })` - Error occurred

## Error Responses

All errors follow this format:
```json
{
  "message": "Error description"
}
```

Common status codes:
- 400: Bad Request
- 401: Unauthorized
- 403: Forbidden
- 404: Not Found
- 500: Internal Server Error
