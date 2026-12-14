require('dotenv').config();
const mongoose = require('mongoose');
const Restaurant = require('./models/Restaurant');
const restaurants = require('./data');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/foodly';

async function seed() {
  try {
    // 1) Check the data first 
    for (const data of restaurants) {
      await new Restaurant(data).validate();
    }

    // 2) Connect, clear, insert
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