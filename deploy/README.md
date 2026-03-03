# Deployment Guide

## Heroku Deployment (Backend)

### Prerequisites
- Heroku CLI installed
- Heroku account

### Steps

1. Create a new Heroku app:
```bash
heroku create expertguard-api
```

2. Add MongoDB addon:
```bash
heroku addons:create mongolab:sandbox
```

3. Set environment variables:
```bash
heroku config:set JWT_SECRET=your_secret_key
heroku config:set NODE_ENV=production
heroku config:set FRONTEND_URL=https://your-frontend-url.vercel.app
```

4. Deploy:
```bash
cd backend
git init
heroku git:remote -a expertguard-api
git add .
git commit -m "Deploy backend"
git push heroku main
```

5. Run seed (optional):
```bash
heroku run npm run seed
```

## Vercel Deployment (Frontend)

### Prerequisites
- Vercel CLI installed or use Vercel dashboard
- Vercel account

### Steps

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Deploy from frontend directory:
```bash
cd frontend
vercel
```

3. Set environment variables in Vercel dashboard:
```
VITE_API_URL=https://your-backend-url.herokuapp.com/api
VITE_SOCKET_URL=https://your-backend-url.herokuapp.com
```

4. Redeploy with production settings:
```bash
vercel --prod
```

## Docker Deployment

### Single Server Deployment

1. Clone repository on server
2. Create `.env` files in backend and frontend
3. Run:
```bash
docker-compose up -d
```

4. Access application at `http://your-server-ip`

### Docker Swarm / Kubernetes

See `docker-compose.yml` for service definitions. Adapt for your orchestration platform.

## Environment Variables

### Backend (.env)
```
NODE_ENV=production
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
JWT_EXPIRE=7d
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
FRONTEND_URL=https://your-frontend-url.com
```

### Frontend (.env)
```
VITE_API_URL=https://your-backend-url.com/api
VITE_SOCKET_URL=https://your-backend-url.com
```

## Post-Deployment

1. Test all endpoints using Postman collection
2. Verify Socket.IO connections work
3. Test file uploads with Cloudinary
4. Run seed script to populate demo data
5. Monitor logs for errors

## Monitoring

- Backend logs: `heroku logs --tail -a expertguard-api`
- Frontend logs: Check Vercel dashboard
- Docker logs: `docker-compose logs -f`

## Scaling

- Heroku: Upgrade dyno type or add more dynos
- Vercel: Automatic scaling
- Docker: Use load balancer and multiple containers
