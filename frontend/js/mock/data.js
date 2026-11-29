// Shapes mirror the future DB schema. Add images named like these (name-WxH.jpg) to assets/images.
const img = (n, w, h) => `/assets/images/${n}-${w}x${h}.jpg`;
export const restaurants = [
  { id: 1, name: 'Koshary El Tahrir', cuisine: 'Egyptian', rating: 4.6, etaMin: 25, deliveryFee: 15, image: img('resto-1', 380, 260) },
  { id: 2, name: 'Burger Alley', cuisine: 'Burgers', rating: 4.4, etaMin: 30, deliveryFee: 20, image: img('resto-2', 380, 260) },
  { id: 3, name: 'Pizza Napoli', cuisine: 'Italian', rating: 4.7, etaMin: 35, deliveryFee: 25, image: img('resto-3', 380, 260) },
  { id: 4, name: 'Sushi Nile', cuisine: 'Japanese', rating: 4.5, etaMin: 40, deliveryFee: 30, image: img('resto-4', 380, 260) },
];
export const menuItems = [
  { id: 101, restaurantId: 1, name: 'Koshary Large', description: 'Rice, lentils, pasta, crispy onions', price: 45, image: img('dish-101', 96, 96) },
  { id: 102, restaurantId: 1, name: 'Hawawshi', description: 'Spiced beef baked in baladi bread', price: 70, image: img('dish-102', 96, 96) },
  { id: 201, restaurantId: 2, name: 'Classic Cheeseburger', description: 'Beef patty, cheddar, pickles', price: 95, image: img('dish-201', 96, 96) },
  { id: 202, restaurantId: 2, name: 'Fries', description: 'Crispy salted fries', price: 35, image: img('dish-202', 96, 96) },
  { id: 301, restaurantId: 3, name: 'Margherita', description: 'Tomato, mozzarella, basil', price: 120, image: img('dish-301', 96, 96) },
  { id: 401, restaurantId: 4, name: 'Salmon Roll (8 pcs)', description: 'Fresh salmon, avocado, nori', price: 150, image: img('dish-401', 96, 96) },
];
export const categories = ['Egyptian', 'Burgers', 'Italian', 'Japanese', 'Desserts'];
