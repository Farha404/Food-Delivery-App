require('dotenv').config();
const path = require('path');
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const Restaurant = require('./models/Restaurant');
const Order = require('./models/Order');

const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/foodly';

const app = express();
app.use(cors());
app.use(express.json());

// Serve the frontend from the same server: open http://localhost:3000
app.use(express.static(path.join(__dirname, '..', 'frontend')));

// ---------- helpers ----------
const isValidId = (id) => mongoose.isValidObjectId(id);
const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// Turn a Mongoose validation error into a readable 400 message
function validationMessage(err) {
  return Object.values(err.errors).map((e) => e.message).join(', ');
}

// ---------- RESTAURANTS (main collection) ----------

// GET /api/restaurants?category=Pizza&search=burg&minRating=4&isOpen=true
app.get('/api/restaurants', async (req, res) => {
  try {
    const filter = {};
    if (req.query.category) {
      filter.category = new RegExp('^' + escapeRegex(req.query.category) + '$', 'i');
    }
    if (req.query.search) {
      filter.name = new RegExp(escapeRegex(req.query.search), 'i');
    }
    if (req.query.minRating !== undefined) {
      const min = Number(req.query.minRating);
      if (Number.isNaN(min)) return res.status(400).json({ error: 'minRating must be a number' });
      filter.rating = { $gte: min };
    }
    if (req.query.isOpen !== undefined) {
      filter.isOpen = req.query.isOpen === 'true';
    }

    let query = Restaurant.find(filter).sort({ rating: -1, name: 1 });
    if (req.query.limit) {
      const limit = Number(req.query.limit);
      if (!Number.isInteger(limit) || limit < 1) {
        return res.status(400).json({ error: 'limit must be a positive whole number' });
      }
      query = query.limit(limit);
    }
    res.json(await query);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// GET /api/restaurants/:id
app.get('/api/restaurants/:id', async (req, res) => {
  try {
    if (!isValidId(req.params.id)) return res.status(400).json({ error: 'Invalid restaurant id' });
    const restaurant = await Restaurant.findById(req.params.id);
    if (!restaurant) return res.status(404).json({ error: 'Restaurant not found' });
    res.json(restaurant);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// POST /api/restaurants
app.post('/api/restaurants', async (req, res) => {
  try {
    const restaurant = await Restaurant.create(req.body);
    res.status(201).json(restaurant);
  } catch (err) {
    if (err.name === 'ValidationError') return res.status(400).json({ error: validationMessage(err) });
    res.status(500).json({ error: 'Server error' });
  }
});

// PUT /api/restaurants/:id
app.put('/api/restaurants/:id', async (req, res) => {
  try {
    if (!isValidId(req.params.id)) return res.status(400).json({ error: 'Invalid restaurant id' });
    if (!req.body || Object.keys(req.body).length === 0) {
      return res.status(400).json({ error: 'No data to update' });
    }
    const restaurant = await Restaurant.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!restaurant) return res.status(404).json({ error: 'Restaurant not found' });
    res.json(restaurant);
  } catch (err) {
    if (err.name === 'ValidationError') return res.status(400).json({ error: validationMessage(err) });
    if (err.name === 'CastError') return res.status(400).json({ error: 'Invalid value for ' + err.path });
    res.status(500).json({ error: 'Server error' });
  }
});

// DELETE /api/restaurants/:id
app.delete('/api/restaurants/:id', async (req, res) => {
  try {
    if (!isValidId(req.params.id)) return res.status(400).json({ error: 'Invalid restaurant id' });
    const restaurant = await Restaurant.findByIdAndDelete(req.params.id);
    if (!restaurant) return res.status(404).json({ error: 'Restaurant not found' });
    res.json({ message: 'Restaurant deleted', id: restaurant._id });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// ---------- ORDERS (second collection) ----------

// GET /api/orders  (newest first)
app.get('/api/orders', async (req, res) => {
  try {
    res.json(await Order.find().sort({ createdAt: -1 }));
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// POST /api/orders   body: { customerName, phone, address, notes?, restaurant?, items: [{name, price, quantity}] }
// The total is calculated here on the server, so the client cannot fake it.
app.post('/api/orders', async (req, res) => {
  try {
    const body = req.body || {};
    const items = Array.isArray(body.items) ? body.items : [];
    const total = items.reduce((sum, i) => sum + (Number(i.price) || 0) * (Number(i.quantity) || 0), 0);

    const order = await Order.create({
      customerName: body.customerName,
      phone: body.phone,
      address: body.address,
      notes: body.notes,
      restaurant: body.restaurant,
      items,
      total
    });
    res.status(201).json(order);
  } catch (err) {
    if (err.name === 'ValidationError') return res.status(400).json({ error: validationMessage(err) });
    res.status(500).json({ error: 'Server error' });
  }
});

// ---------- errors ----------

// Unknown /api route
app.use('/api', (req, res) => res.status(404).json({ error: 'Route not found' }));

// Bad JSON in the request body -> 400
app.use((err, req, res, next) => {
  if (err.type === 'entity.parse.failed') return res.status(400).json({ error: 'Invalid JSON body' });
  res.status(500).json({ error: 'Server error' });
});

// ---------- start ----------
mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log('MongoDB connected');
    app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
  })
  .catch((err) => {
    console.error('MongoDB connection failed:', err.message);
    process.exit(1);
  });
