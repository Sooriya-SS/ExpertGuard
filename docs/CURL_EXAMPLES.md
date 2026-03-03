# API Testing with cURL

Complete collection of cURL commands to test all ExpertGuard API endpoints.

## Setup

```bash
# Set base URL
export API_URL="http://localhost:5000/api"

# After login, set token
export TOKEN="your_jwt_token_here"
```

## Authentication

### Register New User

```bash
# Register as Buyer
curl -X POST $API_URL/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Buyer",
    "email": "john@example.com",
    "password": "Password123",
    "role": "buyer",
    "phone": "+1234567890"
  }'

# Register as Seller
curl -X POST $API_URL/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Jane Seller",
    "email": "jane@example.com",
    "password": "Password123",
    "role": "seller"
  }'

# Register as Technician
curl -X POST $API_URL/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Bob Technician",
    "email": "bob@example.com",
    "password": "Password123",
    "role": "technician"
  }'
```

### Login

```bash
# Login as Buyer
curl -X POST $API_URL/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "buyer@example.com",
    "password": "Password123"
  }'

# Save the token from response
export TOKEN="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
```

## Products

### Create Product (Seller Only)

```bash
# Simple product without images
curl -X POST $API_URL/products \
  -H "Authorization: Bearer $TOKEN" \
  -F "title=Laptop Dell XPS 15" \
  -F "description=Excellent condition, barely used" \
  -F "category=electronics" \
  -F "originalPrice=1200"

# Product with images
curl -X POST $API_URL/products \
  -H "Authorization: Bearer $TOKEN" \
  -F "title=iPhone 13 Pro" \
  -F "description=Like new, with box" \
  -F "category=electronics" \
  -F "originalPrice=900" \
  -F "images=@/path/to/image1.jpg" \
  -F "images=@/path/to/image2.jpg"
```

### Get All Products

```bash
# Get all products
curl $API_URL/products

# Get verified products only
curl "$API_URL/products?verified=true"

# Filter by category
curl "$API_URL/products?category=electronics"

# Filter by status
curl "$API_URL/products?status=approved"

# Pagination
curl "$API_URL/products?page=1&limit=10"

# Combined filters
curl "$API_URL/products?verified=true&category=electronics&page=1&limit=5"
```

### Get Product by ID

```bash
# Replace PRODUCT_ID with actual ID
curl $API_URL/products/PRODUCT_ID
```

### Update Product Status (Technician/Admin Only)

```bash
# Approve product
curl -X PATCH $API_URL/products/PRODUCT_ID/status \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "status": "approved"
  }'

# Reject product
curl -X PATCH $API_URL/products/PRODUCT_ID/status \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "status": "rejected",
    "rejectionReason": "Product does not meet quality standards"
  }'
```

## Reviews

### Submit Review (Technician Only)

```bash
# Review without images
curl -X POST $API_URL/products/PRODUCT_ID/review \
  -H "Authorization: Bearer $TOKEN" \
  -F "reportText=Product verified. All components working. Minor scratches on back." \
  -F "suggestedPrice=850"

# Review with verified images
curl -X POST $API_URL/products/PRODUCT_ID/review \
  -H "Authorization: Bearer $TOKEN" \
  -F "reportText=Thoroughly tested. Battery health 95%. Screen perfect." \
  -F "suggestedPrice=850" \
  -F "verifiedImages=@/path/to/verified1.jpg" \
  -F "verifiedImages=@/path/to/verified2.jpg"
```

### Get Product Review

```bash
curl $API_URL/products/PRODUCT_ID/review
```

## Bids

### Place Bid (Buyer Only)

```bash
# Place a bid
curl -X POST $API_URL/products/PRODUCT_ID/bids \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "amount": 800
  }'

# Place higher bid
curl -X POST $API_URL/products/PRODUCT_ID/bids \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "amount": 850
  }'
```

### Get Product Bids

```bash
curl $API_URL/products/PRODUCT_ID/bids
```

### Accept Bid (Seller Only)

```bash
curl -X PATCH $API_URL/bids/BID_ID/accept \
  -H "Authorization: Bearer $TOKEN"
```

## Users

### Get User Profile

```bash
curl $API_URL/users/USER_ID \
  -H "Authorization: Bearer $TOKEN"
```

### Update User Profile

```bash
curl -X PATCH $API_URL/users/USER_ID \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Updated Name",
    "phone": "+1987654321"
  }'
```

## Admin

### Get Platform Statistics (Admin Only)

```bash
curl $API_URL/admin/stats \
  -H "Authorization: Bearer $TOKEN"
```

## Health Check

```bash
curl $API_URL/health
```

## Complete Workflow Example

```bash
# 1. Register and login as seller
curl -X POST $API_URL/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Seller","email":"seller2@test.com","password":"Pass123","role":"seller"}'

SELLER_TOKEN=$(curl -X POST $API_URL/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"seller2@test.com","password":"Pass123"}' \
  | jq -r '.token')

# 2. Create product
PRODUCT_ID=$(curl -X POST $API_URL/products \
  -H "Authorization: Bearer $SELLER_TOKEN" \
  -F "title=Test Product" \
  -F "description=Test" \
  -F "category=electronics" \
  -F "originalPrice=500" \
  | jq -r '._id')

# 3. Login as technician
TECH_TOKEN=$(curl -X POST $API_URL/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"technician@example.com","password":"Password123"}' \
  | jq -r '.token')

# 4. Submit review
curl -X POST $API_URL/products/$PRODUCT_ID/review \
  -H "Authorization: Bearer $TECH_TOKEN" \
  -F "reportText=Verified and tested" \
  -F "suggestedPrice=450"

# 5. Login as buyer
BUYER_TOKEN=$(curl -X POST $API_URL/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"buyer@example.com","password":"Password123"}' \
  | jq -r '.token')

# 6. Place bid
curl -X POST $API_URL/products/$PRODUCT_ID/bids \
  -H "Authorization: Bearer $BUYER_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"amount": 425}'

# 7. Get product with all details
curl $API_URL/products/$PRODUCT_ID
```

## Error Testing

### Test Authentication Errors

```bash
# No token
curl -X POST $API_URL/products \
  -H "Content-Type: application/json" \
  -d '{"title":"Test"}'

# Invalid token
curl -X POST $API_URL/products \
  -H "Authorization: Bearer invalid_token" \
  -H "Content-Type: application/json" \
  -d '{"title":"Test"}'
```

### Test Authorization Errors

```bash
# Buyer trying to create product (should fail)
curl -X POST $API_URL/products \
  -H "Authorization: Bearer $BUYER_TOKEN" \
  -F "title=Test" \
  -F "description=Test" \
  -F "category=electronics" \
  -F "originalPrice=100"

# Non-admin accessing admin endpoint (should fail)
curl $API_URL/admin/stats \
  -H "Authorization: Bearer $BUYER_TOKEN"
```

### Test Validation Errors

```bash
# Missing required fields
curl -X POST $API_URL/products \
  -H "Authorization: Bearer $SELLER_TOKEN" \
  -F "title=Test"

# Invalid bid amount
curl -X POST $API_URL/products/PRODUCT_ID/bids \
  -H "Authorization: Bearer $BUYER_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"amount": -100}'

# Bid lower than highest
curl -X POST $API_URL/products/PRODUCT_ID/bids \
  -H "Authorization: Bearer $BUYER_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"amount": 50}'
```

## Tips

### Pretty Print JSON Response

```bash
curl $API_URL/products | jq '.'
```

### Save Response to File

```bash
curl $API_URL/products > products.json
```

### Show Response Headers

```bash
curl -i $API_URL/health
```

### Verbose Output (Debug)

```bash
curl -v $API_URL/health
```

### Follow Redirects

```bash
curl -L $API_URL/endpoint
```

### Set Timeout

```bash
curl --max-time 10 $API_URL/products
```

## Batch Testing Script

Create a file `test-api.sh`:

```bash
#!/bin/bash

API_URL="http://localhost:5000/api"

echo "Testing Health Check..."
curl -s $API_URL/health | jq '.'

echo "\nTesting Login..."
TOKEN=$(curl -s -X POST $API_URL/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"buyer@example.com","password":"Password123"}' \
  | jq -r '.token')

echo "Token: $TOKEN"

echo "\nTesting Products..."
curl -s $API_URL/products?verified=true | jq '.products | length'

echo "\nAll tests completed!"
```

Run with:
```bash
chmod +x test-api.sh
./test-api.sh
```
