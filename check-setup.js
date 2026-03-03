#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

console.log('🔍 ExpertGuard Setup Checker\n');

// Check Node version
const nodeVersion = process.version;
console.log(`✓ Node.js version: ${nodeVersion}`);

// Check if .env files exist
const backendEnv = fs.existsSync(path.join(__dirname, 'backend', '.env'));
const frontendEnv = fs.existsSync(path.join(__dirname, 'frontend', '.env'));

console.log(`${backendEnv ? '✓' : '✗'} Backend .env file: ${backendEnv ? 'Found' : 'Missing'}`);
console.log(`${frontendEnv ? '✓' : '✗'} Frontend .env file: ${frontendEnv ? 'Found' : 'Missing'}`);

// Check if node_modules exist
const backendModules = fs.existsSync(path.join(__dirname, 'backend', 'node_modules'));
const frontendModules = fs.existsSync(path.join(__dirname, 'frontend', 'node_modules'));

console.log(`${backendModules ? '✓' : '✗'} Backend dependencies: ${backendModules ? 'Installed' : 'Not installed'}`);
console.log(`${frontendModules ? '✓' : '✗'} Frontend dependencies: ${frontendModules ? 'Installed' : 'Not installed'}`);

// Read and check MongoDB URI
if (backendEnv) {
  const envContent = fs.readFileSync(path.join(__dirname, 'backend', '.env'), 'utf8');
  const mongoUri = envContent.match(/MONGO_URI=(.+)/)?.[1];
  
  if (mongoUri && mongoUri.includes('mongodb://localhost')) {
    console.log('\n⚠️  Using local MongoDB. Make sure MongoDB is running!');
    console.log('   Start MongoDB: mongod');
    console.log('   Or use MongoDB Atlas (see SETUP_MONGODB.md)');
  } else if (mongoUri && mongoUri.includes('mongodb+srv://')) {
    console.log('\n✓ Using MongoDB Atlas (cloud database)');
  } else {
    console.log('\n✗ MongoDB URI not configured properly');
  }
}

console.log('\n📋 Next Steps:');

if (!backendEnv || !frontendEnv) {
  console.log('1. Create .env files:');
  if (!backendEnv) console.log('   cp backend/.env.example backend/.env');
  if (!frontendEnv) console.log('   cp frontend/.env.example frontend/.env');
}

if (!backendModules || !frontendModules) {
  console.log('2. Install dependencies:');
  console.log('   npm run install:all');
}

console.log('3. Setup MongoDB (see SETUP_MONGODB.md)');
console.log('4. Seed database: npm run seed');
console.log('5. Start servers: npm run dev');
console.log('\n✨ Access app at: http://localhost:5173\n');
