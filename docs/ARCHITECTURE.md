# ExpertGuard Architecture

## System Overview

ExpertGuard is a full-stack MERN application with real-time capabilities for product verification and bidding.

## Architecture Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                         Frontend                             │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  React + Vite + Tailwind CSS                         │  │
│  │  - Authentication (JWT)                              │  │
│  │  - Role-based routing                                │  │
│  │  - Real-time Socket.IO client                        │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                            │
                            │ HTTPS/WSS
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                      Backend (Node.js)                       │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  Express.js REST API                                 │  │
│  │  - JWT Authentication                                │  │
│  │  - RBAC Middleware                                   │  │
│  │  - File Upload (Multer)                              │  │
│  │  - Rate Limiting                                     │  │
│  │  - Security (Helmet, CORS)                           │  │
│  └──────────────────────────────────────────────────────┘  │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  Socket.IO Server                                    │  │
│  │  - Real-time bidding                                 │  │
│  │  - Real-time chat                                    │  │
│  │  - Room-based communication                          │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                            │
                ┌───────────┴───────────┐
                │                       │
                ▼                       ▼
┌──────────────────────────┐  ┌──────────────────────┐
│      MongoDB Atlas       │  │     Cloudinary       │
│  - Users                 │  │  - Product Images    │
│  - Products              │  │  - Verified Images   │
│  - Reviews               │  │                      │
│  - Bids                  │  │                      │
│  - Messages              │  │                      │
└──────────────────────────┘  └──────────────────────┘
```

## Component Breakdown

### Frontend Components

1. **Pages**
   - Home: Landing page with platform overview
   - Login/Register: Authentication pages
   - Marketplace: Browse verified products
   - ProductDetail: View product with bidding and chat
   - SellerDashboard: Submit and manage products
   - TechnicianDashboard: Review pending products
   - AdminDashboard: View platform statistics

2. **Context**
   - AuthContext: Global authentication state

3. **Utils**
   - api.js: Axios instance with interceptors
   - socket.js: Socket.IO client management

### Backend Structure

1. **Routes**
   - /api/auth: Authentication endpoints
   - /api/users: User management
   - /api/products: Product CRUD
   - /api/products/:id/review: Review submission
   - /api/products/:id/bids: Bidding
   - /api/admin: Admin statistics

2. **Middleware**
   - auth.js: JWT verification and RBAC
   - upload.js: File upload handling
   - errorHandler.js: Global error handling

3. **Models**
   - User: Authentication and profile
   - Product: Product information and status
   - Review: Technician reviews
   - Bid: Bidding information
   - Message: Chat messages

4. **Socket Handlers**
   - joinProductRoom: Join product-specific room
   - newBid: Real-time bid placement
   - newMessage: Real-time chat
   - acceptBid: Bid acceptance notification

## Data Flow

### Product Submission Flow
```
Seller → Submit Product → Backend API → MongoDB
                                      ↓
                            Status: "pending"
```

### Review Flow
```
Technician → Select Product → Submit Review → Backend API
                                             ↓
                                    Update Product Status
                                             ↓
                                    Status: "approved"
                                             ↓
                                    Visible in Marketplace
```

### Bidding Flow
```
Buyer → View Product → Place Bid → Socket.IO → Backend
                                              ↓
                                    Validate & Save to DB
                                              ↓
                                    Broadcast to Room
                                              ↓
                            All Connected Clients Updated
```

### Chat Flow
```
User → Send Message → Socket.IO → Backend → Save to DB
                                          ↓
                                Broadcast to Product Room
                                          ↓
                            All Participants Receive Message
```

## Security Layers

1. **Authentication**: JWT tokens with expiration
2. **Authorization**: Role-based access control
3. **Input Validation**: Server-side validation
4. **Rate Limiting**: Prevent abuse
5. **CORS**: Restrict origins
6. **Helmet**: Security headers
7. **Password Hashing**: bcrypt with salt
8. **File Validation**: Type and size checks

## Database Schema

### User
- _id, name, email, passwordHash, role, phone, createdAt

### Product
- _id, sellerId, title, description, category, images[], originalPrice, status, technicianId, suggestedPrice, createdAt

### Review
- _id, productId, technicianId, reportText, verifiedImages[], suggestedPrice, createdAt

### Bid
- _id, productId, buyerId, amount, status, createdAt

### Message
- _id, productId, senderId, text, createdAt

## Deployment Architecture

### Development
```
Local Machine
├── Backend (localhost:5000)
├── Frontend (localhost:5173)
└── MongoDB (localhost:27017)
```

### Production (Recommended)
```
Vercel (Frontend) ←→ Heroku (Backend) ←→ MongoDB Atlas
                           ↓
                      Cloudinary
```

### Docker
```
Docker Host
├── nginx (Port 80) → Frontend Container
├── Backend Container (Port 5000)
└── MongoDB Container (Port 27017)
```

## Scalability Considerations

1. **Horizontal Scaling**: Backend can run multiple instances behind load balancer
2. **Database**: MongoDB Atlas auto-scaling
3. **File Storage**: Cloudinary CDN for global distribution
4. **Socket.IO**: Can use Redis adapter for multi-instance support
5. **Caching**: Can add Redis for session and data caching

## Monitoring & Logging

1. **Winston Logger**: Structured logging in backend
2. **Error Tracking**: Can integrate Sentry
3. **Performance**: Can add New Relic or DataDog
4. **Uptime**: Can use UptimeRobot or Pingdom

## Future Enhancements

1. **Microservices**: Split into auth, product, bidding services
2. **Message Queue**: Add RabbitMQ for async processing
3. **Search**: Integrate Elasticsearch
4. **CDN**: CloudFront for static assets
5. **Mobile**: React Native app
6. **Analytics**: Google Analytics integration
