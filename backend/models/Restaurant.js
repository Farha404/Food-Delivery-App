const mongoose = require('mongoose');

// One dish inside a restaurant's menu (embedded, no separate collection)
const menuItemSchema = new mongoose.Schema({
  name: { type: String, required: [true, 'Menu item name is required'], trim: true },
  description: { type: String, trim: true, default: '' },
  price: { type: Number, required: [true, 'Menu item price is required'], min: 0 },
  category: { type: String, trim: true, default: '' },
  image: { type: String, trim: true, default: '' }
});


// MAIN collection: restaurants (shown on the landing, listing and details pages)
const restaurantSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, 'Name is required'], trim: true },
    cuisine: { type: String, required: [true, 'Cuisine is required'], trim: true },
    description: { type: String, trim: true, default: '' },
    rating: { type: Number, min: 0, max: 5, default: 4 },
    etaMin: { type: Number, min: 0, default: 30 }, // delivery time in minutes
    deliveryFee: { type: Number, min: 0, default: 0 },
    image: { type: String, trim: true, default: '' },
    galleryImage: { type: String, trim: true, default: '' },
    isOpen: { type: Boolean, default: true },
    menu: { type: [menuItemSchema], default: [] }
  },
  { timestamps: true }
);

// Configure JSON serialization
restaurantSchema.set('toJSON', {
  virtuals: true,
  versionKey: false,
  transform: (doc, ret) => {
    delete ret._id;
  }
});

menuItemSchema.set('toJSON', {
  virtuals: true,
  versionKey: false,
  transform: (doc, ret) => {
    delete ret._id;
  }
});

module.exports = mongoose.model('Restaurant', restaurantSchema);
