/*
 * MOCK DATA — Foodly (owner: Member 6)
 * The shapes below mirror the future database / API schema.
 *
 * RESTAURANT
 *   id           number   unique id (used in restaurant.html?id=<id>)
 *   name         string
 *   cuisine      string   one of `categories` (below)
 *   rating       number   0 - 5, one decimal
 *   etaMin       number   delivery time in minutes
 *   deliveryFee  number   in EGP (0 = free delivery)
 *   image        string   /assets/images/resto_<id>.jpg   (380 x 260)
 *   description  string   one short sentence
 *
 * MENU ITEM
 *   id            number   unique id (restaurant id * 100 + n)
 *   restaurantId  number   -> RESTAURANT.id
 *   name          string
 *   description   string
 *   price         number   in EGP
 *   image         string   /assets/images/dish-<id>.jpg   (96 x 96)
 *
 * CART ITEM (stored in localStorage by js/core/cart.js)
 *   a MENU ITEM copy + qty (number, >= 1)
 *
 * IMAGE NAMES
 *   image_1 ... image_9 are reserved for the landing page.
 *   Restaurant photos:  resto_1.jpg ... resto_8.jpg
 *   Dish photos:        dish-<menu item id>.jpg
 */
const img = (name) => `/assets/images/${name}.jpg`;

export const restaurants = [
  { id: 1, name: 'Koshary El Tahrir', cuisine: 'Egyptian', rating: 4.6, etaMin: 25, deliveryFee: 15, image: img('resto_1'), description: 'Classic Egyptian koshary and baladi street food.' },
  { id: 2, name: 'Burger Alley', cuisine: 'Burgers', rating: 4.4, etaMin: 30, deliveryFee: 20, image: img('resto_2'), description: 'Smash burgers, crispy fries and thick shakes.' },
  { id: 3, name: 'Pizza Napoli', cuisine: 'Italian', rating: 4.7, etaMin: 35, deliveryFee: 25, image: img('resto_3'), description: 'Wood-fired pizza and fresh pasta, made to order.' },
  { id: 4, name: 'Sushi Nile', cuisine: 'Japanese', rating: 4.5, etaMin: 40, deliveryFee: 30, image: img('resto_4'), description: 'Hand-rolled sushi and warm ramen bowls.' },
  { id: 5, name: 'Sweet Tooth Bakery', cuisine: 'Desserts', rating: 4.8, etaMin: 20, deliveryFee: 0, image: img('resto_5'), description: 'Fresh cakes, waffles, crepes and ice cream.' },
  { id: 6, name: 'Cairo Grill House', cuisine: 'Egyptian', rating: 4.3, etaMin: 45, deliveryFee: 25, image: img('resto_6'), description: 'Charcoal kebab, kofta and grilled chicken.' },
  { id: 7, name: 'Big Stack Burgers', cuisine: 'Burgers', rating: 4.1, etaMin: 35, deliveryFee: 15, image: img('resto_7'), description: 'Loaded double burgers and chicken sandwiches.' },
  { id: 8, name: 'La Pasta Casa', cuisine: 'Italian', rating: 4.2, etaMin: 30, deliveryFee: 20, image: img('resto_8'), description: 'Creamy pasta, lasagna and tiramisu.' },
];

export const menuItems = [
  { id: 101, restaurantId: 1, name: 'Koshary Large', description: 'Rice, lentils, pasta, crispy onions', price: 45, image: img('dish-101') },
  { id: 102, restaurantId: 1, name: 'Hawawshi', description: 'Spiced beef baked in baladi bread', price: 70, image: img('dish-102') },
  { id: 201, restaurantId: 2, name: 'Classic Cheeseburger', description: 'Beef patty, cheddar, pickles', price: 95, image: img('dish-201') },
  { id: 202, restaurantId: 2, name: 'Fries', description: 'Crispy salted fries', price: 35, image: img('dish-202') },
  { id: 301, restaurantId: 3, name: 'Margherita', description: 'Tomato, mozzarella, basil', price: 120, image: img('dish-301') },
  { id: 302, restaurantId: 3, name: 'Penne Arrabbiata', description: 'Spicy tomato sauce, garlic, parsley', price: 105, image: img('dish-302') },
  { id: 401, restaurantId: 4, name: 'Salmon Roll (8 pcs)', description: 'Fresh salmon, avocado, nori', price: 150, image: img('dish-401') },
  { id: 402, restaurantId: 4, name: 'Chicken Ramen', description: 'Rich broth, noodles, soft egg', price: 130, image: img('dish-402') },
  { id: 501, restaurantId: 5, name: 'Belgian Waffle', description: 'Warm waffle, chocolate sauce, strawberries', price: 85, image: img('dish-501') },
  { id: 502, restaurantId: 5, name: 'Chocolate Lava Cake', description: 'Molten centre, vanilla ice cream', price: 75, image: img('dish-502') },
  { id: 601, restaurantId: 6, name: 'Mixed Grill (1 kg)', description: 'Kofta, kebab and grilled chicken', price: 320, image: img('dish-601') },
  { id: 602, restaurantId: 6, name: 'Kofta Sandwich', description: 'Grilled kofta, tahini, salad', price: 60, image: img('dish-602') },
  { id: 701, restaurantId: 7, name: 'Double Stack Burger', description: 'Two patties, cheese, special sauce', price: 140, image: img('dish-701') },
  { id: 702, restaurantId: 7, name: 'Crispy Chicken Sandwich', description: 'Fried chicken, slaw, mayo', price: 90, image: img('dish-702') },
  { id: 801, restaurantId: 8, name: 'Fettuccine Alfredo', description: 'Creamy parmesan sauce, chicken', price: 115, image: img('dish-801') },
  { id: 802, restaurantId: 8, name: 'Tiramisu', description: 'Coffee-soaked layers, mascarpone', price: 70, image: img('dish-802') },
];

export const categories = ['Egyptian', 'Burgers', 'Italian', 'Japanese', 'Desserts'];
