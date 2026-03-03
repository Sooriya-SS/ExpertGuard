# 🎮 ExpertGuard - Demo Mode (No Database Required!)

## ✨ What's This?

This is a **fully functional demo** of ExpertGuard that works **without any database or backend setup**!

- ✅ No MongoDB needed
- ✅ No backend server needed
- ✅ 50+ real products with images
- ✅ All features working with mock data
- ✅ Instant setup - just run and go!

## 🚀 Quick Start (30 seconds)

```bash
# 1. Install frontend dependencies (if not done)
cd frontend
npm install

# 2. Start the demo
npm run dev
```

**That's it!** Open http://localhost:5173 (or the port shown in terminal)

## 🔑 Demo Login Credentials

Use these credentials to test different roles:

| Role | Email | Password |
|------|-------|----------|
| **Buyer** | buyer@example.com | Password123 |
| **Seller** | seller@example.com | Password123 |
| **Technician** | technician@example.com | Password123 |
| **Admin** | admin@example.com | Password123 |

## 📦 What's Included

### 50+ Products Across Categories

**Electronics** (20 products)
- iPhone 14 Pro Max, MacBook Pro M2, Samsung Galaxy S23 Ultra
- Sony WH-1000XM5 Headphones, iPad Pro, Canon EOS R6
- Dell XPS 15, Apple Watch Series 8, Nintendo Switch OLED
- PlayStation 5, Bose Speakers, GoPro HERO11, DJI Drone
- Kindle, Logitech Mouse, Samsung TV, Fitbit, Ring Doorbell
- Oculus Quest 2, Razer Keyboard, and more!

**Furniture** (15 products)
- Herman Miller Aeron Chair, L-Shaped Desk, Leather Sectional
- Queen Bed Frame, Dining Table Set, Bookshelf, Standing Desk
- Accent Chair, Coffee Table, Wardrobe, Patio Set, TV Stand
- Bar Stools, Floor Lamp, Area Rug

**Vehicles** (5 products)
- 2020 Tesla Model 3, 2019 Honda Civic, 2021 Toyota RAV4
- 2018 BMW 3 Series, 2022 Ford F-150

**Appliances** (5 products)
- Samsung Refrigerator, LG Washer & Dryer, Dyson Vacuum
- KitchenAid Mixer, Ninja Air Fryer

**Tools** (5 products)
- DeWalt Drill Kit, Milwaukee Circular Saw, Craftsman Tool Chest
- Bosch Laser Level, Makita Angle Grinder

## 🎯 Test All Features

### 1. Browse Marketplace
- Login as **Buyer**
- Browse 50+ verified products
- Use search and category filters
- View product details with technician reviews

### 2. Seller Dashboard
- Login as **Seller**
- Submit new products
- View your product submissions
- See product status (pending/approved)

### 3. Technician Dashboard
- Login as **Technician**
- Review pending products
- Submit technical reports
- Approve products for marketplace

### 4. Place Bids
- Login as **Buyer**
- Open any product
- Place bids (simulated real-time)
- Send chat messages

### 5. Admin Dashboard
- Login as **Admin**
- View platform statistics
- See charts for products and users
- Monitor recent activity

## 🎨 Features Working in Demo

✅ **Authentication** - Login/Register with role selection
✅ **Product Browsing** - 50+ products with real images
✅ **Search & Filter** - By category and keywords
✅ **Product Details** - Full info with technician reviews
✅ **Bidding System** - Place and view bids
✅ **Chat** - Send messages (simulated)
✅ **Dashboards** - All role-specific dashboards
✅ **Admin Analytics** - Charts and statistics
✅ **Responsive Design** - Works on all screen sizes

## 📸 Product Images

All products use high-quality images from Unsplash:
- Real product photography
- Professional quality
- Fast loading via CDN

## 🔄 How It Works

The demo uses:
- **Mock Data** (`frontend/src/data/mockData.js`) - 50+ products
- **Mock API** (`frontend/src/services/mockApi.js`) - Simulates backend
- **Local Storage** - Saves login state
- **No Network Calls** - Everything runs in browser

## 💡 Perfect For

- **Demos & Presentations** - Show the app instantly
- **Development** - Test frontend without backend
- **Learning** - Understand the UI/UX flow
- **Portfolio** - Showcase your work
- **Testing** - Try all features quickly

## 🔧 Switching to Full Version

Want to use the real backend with database?

1. Setup MongoDB (see [MONGODB_ATLAS_SETUP.md](./MONGODB_ATLAS_SETUP.md))
2. Start backend: `cd backend && npm run dev`
3. Update frontend to use real API (revert mock API changes)
4. Seed database: `npm run seed`

## 📝 Notes

- **Data Persistence**: Changes are not saved (refresh resets)
- **Real-time**: Simulated (no actual Socket.IO)
- **Images**: Loaded from Unsplash CDN
- **Performance**: Instant (no network delay)

## 🎉 Enjoy the Demo!

This demo showcases the complete ExpertGuard platform without any setup hassle. Perfect for:
- Quick demonstrations
- UI/UX testing
- Feature exploration
- Portfolio presentations

**No database, no backend, no problem!** 🚀

---

## 🆘 Troubleshooting

### Port Already in Use
```bash
# Kill process on port 5173
npx kill-port 5173
```

### Dependencies Error
```bash
cd frontend
rm -rf node_modules
npm install
```

### Images Not Loading
- Check internet connection (images from Unsplash)
- Images load from CDN, no local storage needed

---

**Ready to explore?** Just run `npm run dev` in the frontend folder!
