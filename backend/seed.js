// Run with: npm run seed
// Deletes all restaurants and inserts the ones from data.js (orders are kept).
require('dotenv').config();
const mongoose = require('mongoose');
const Restaurant = require('./models/Restaurant');
const restaurants = require('./data');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/foodly';

async function seed() {
  try {
    await mongoose.connect(MONGO_URI);
    await Restaurant.deleteMany({});
    const inserted = await Restaurant.insertMany(restaurants);
    console.log(`Seeded ${inserted.length} restaurants`);
  } catch (err) {
    console.error('Seeding failed:', err.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seed();
