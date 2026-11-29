const express = require('express');
const path = require('path');
const app = express();
app.use(express.json());
app.use('/api/restaurants', require('./routes/restaurants.routes'));
// TODO Phase 2: auth.routes, orders.routes
app.use(express.static(path.join(__dirname, '../../frontend')));
module.exports = app;
