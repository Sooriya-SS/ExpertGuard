# Entity Relationship Diagram

## Entities and Relationships

```
┌─────────────────┐
│      USER       │
├─────────────────┤
│ _id (PK)        │
│ name            │
│ email (unique)  │
│ passwordHash    │
│ role            │
│ phone           │
│ createdAt       │
└─────────────────┘
        │
        │ 1:N (as seller)
        ▼
┌─────────────────┐
│    PRODUCT      │
├─────────────────┤
│ _id (PK)        │
│ sellerId (FK)   │◄────┐
│ title           │     │
│ description     │     │
│ category        │     │
│ images[]        │     │
│ originalPrice   │     │
│ status          │     │
│ technicianId(FK)│     │ 1:N (as technician)
│ suggestedPrice  │     │
│ createdAt       │     │
└─────────────────┘     │
        │               │
        │ 1:1           │
        ▼               │
┌─────────────────┐     │
│     REVIEW      │     │
├─────────────────┤     │
│ _id (PK)        │     │
│ productId (FK)  │     │
│ technicianId(FK)│─────┘
│ reportText      │
│ verifiedImages[]│
│ suggestedPrice  │
│ createdAt       │
└─────────────────┘

┌─────────────────┐
│      USER       │
└─────────────────┘
        │
        │ 1:N (as buyer)
        ▼
┌─────────────────┐
│      BID        │
├─────────────────┤
│ _id (PK)        │
│ productId (FK)  │◄────┐
│ buyerId (FK)    │     │
│ amount          │     │ 1:N
│ status          │     │
│ createdAt       │     │
└─────────────────┘     │
                        │
┌─────────────────┐     │
│    PRODUCT      │─────┘
└─────────────────┘
        │
        │ 1:N
        ▼
┌─────────────────┐
│    MESSAGE      │
├─────────────────┤
│ _id (PK)        │
│ productId (FK)  │
│ senderId (FK)   │◄────┐
│ text            │     │
│ createdAt       │     │ 1:N
└─────────────────┘     │
                        │
┌─────────────────┐     │
│      USER       │─────┘
└─────────────────┘
```

## Relationships

### User → Product (as Seller)
- One user can create many products
- Each product belongs to one seller
- Relationship: 1:N
- Foreign Key: Product.sellerId → User._id

### User → Product (as Technician)
- One technician can review many products
- Each product can be reviewed by one technician
- Relationship: 1:N
- Foreign Key: Product.technicianId → User._id

### Product → Review
- One product can have one review
- Each review belongs to one product
- Relationship: 1:1
- Foreign Key: Review.productId → Product._id

### User → Review (as Technician)
- One technician can create many reviews
- Each review is created by one technician
- Relationship: 1:N
- Foreign Key: Review.technicianId → User._id

### Product → Bid
- One product can have many bids
- Each bid belongs to one product
- Relationship: 1:N
- Foreign Key: Bid.productId → Product._id

### User → Bid (as Buyer)
- One buyer can place many bids
- Each bid is placed by one buyer
- Relationship: 1:N
- Foreign Key: Bid.buyerId → User._id

### Product → Message
- One product can have many messages
- Each message belongs to one product
- Relationship: 1:N
- Foreign Key: Message.productId → Product._id

### User → Message (as Sender)
- One user can send many messages
- Each message is sent by one user
- Relationship: 1:N
- Foreign Key: Message.senderId → User._id

## Indexes

### User
- email (unique index)

### Product
- status + createdAt (compound index)
- sellerId (index)
- category + status (compound index)

### Review
- productId (index)
- technicianId (index)

### Bid
- productId + createdAt (compound index)
- buyerId (index)

### Message
- productId + createdAt (compound index)

## Enums

### User.role
- seller
- buyer
- technician
- admin

### Product.status
- pending
- under_review
- approved
- rejected
- sold

### Product.category
- electronics
- furniture
- vehicles
- appliances
- tools
- other

### Bid.status
- open
- accepted
- rejected
