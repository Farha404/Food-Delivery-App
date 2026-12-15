const mongoose = require('mongoose');


const orderItemSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, 'Item name is required'], trim: true },
    price: { type: Number, required: [true, 'Item price is required'], min: 0 },
    quantity: { type: Number, required: [true, 'Item quantity is required'], min: 1 },
    restaurantId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Restaurant',
      required: true
    },
    menuItemId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true
    }
  },
  { _id: false }
);


// SECOND collection: orders (created by the visitor from the checkout form)
const orderSchema = new mongoose.Schema(
  {
    customerName: { type: String, required: [true, 'Customer name is required'], trim: true },
    phone: { type: String, required: [true, 'Phone is required'], trim: true },
    address: { type: String, required: [true, 'Address is required'], trim: true },
    notes: { type: String, trim: true, default: '' },
    restaurant: { type: String, trim: true, default: '' }, // restaurant name (optional)
    items: {
      type: [orderItemSchema],
      validate: [(arr) => arr.length > 0, 'An order needs at least one item']
    },
    deliveryFee: { type: Number, required: true, min: 0, default: 0 },
    total: { type: Number, required: true, min: 0 },
    status: {
      type: String,
      enum: ['pending', 'preparing', 'on the way', 'delivered', 'cancelled'],
      default: 'pending'
    }
  },
  { timestamps: true } // adds createdAt and updatedAt
);

orderSchema.set('toJSON', {
  virtuals: true,
  versionKey: false,
  transform: (doc, ret) => {
    delete ret._id;
  }
});

module.exports = mongoose.model('Order', orderSchema);
