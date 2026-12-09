// Seed data (used only by seed.js). Prices are in EGP.
// Images point to files in frontend/assets/images/restaurants/ (add them there).

const img = (file) => `/assets/images/restaurants/${file}`;
const dish = (name, description, price, category) => ({ name, description, price, category });

module.exports = [
  {
    name: 'Napoli Pizza House',
    category: 'Pizza',
    description: 'Wood-fired Neapolitan pizza made with fresh mozzarella and San Marzano tomatoes.',
    rating: 4.7, deliveryTime: 30, deliveryFee: 25, isOpen: true,
    image: img('napoli-pizza-house.jpg'),
    menu: [
      dish('Margherita', 'Tomato sauce, mozzarella, fresh basil', 140, 'Pizza'),
      dish('Pepperoni', 'Mozzarella and spicy pepperoni slices', 175, 'Pizza'),
      dish('Quattro Formaggi', 'Four-cheese pizza with a creamy base', 190, 'Pizza'),
      dish('Garlic Bread', 'Toasted bread with garlic butter', 55, 'Sides'),
      dish('Tiramisu', 'Classic coffee dessert', 80, 'Desserts')
    ]
  },
  {
    name: 'Smash Burger Co.',
    category: 'Burgers',
    description: 'Juicy smashed beef burgers with house sauce and crispy fries.',
    rating: 4.6, deliveryTime: 25, deliveryFee: 20, isOpen: true,
    image: img('smash-burger-co.jpg'),
    menu: [
      dish('Classic Smash', 'Double beef patty, cheddar, pickles, house sauce', 165, 'Burgers'),
      dish('Bacon Deluxe', 'Beef patty, beef bacon, caramelized onions', 195, 'Burgers'),
      dish('Chicken Crunch', 'Crispy chicken fillet, lettuce, mayo', 150, 'Burgers'),
      dish('Loaded Fries', 'Fries with cheese sauce and jalapeños', 70, 'Sides'),
      dish('Chocolate Shake', 'Thick chocolate milkshake', 75, 'Drinks')
    ]
  },
  {
    name: 'Koshary El Tahrir',
    category: 'Egyptian',
    description: 'Egyptian street-food classic: rice, lentils, pasta and spicy tomato sauce.',
    rating: 4.8, deliveryTime: 20, deliveryFee: 15, isOpen: true,
    image: img('koshary-el-tahrir.jpg'),
    menu: [
      dish('Koshary Regular', 'Rice, macaroni, lentils, chickpeas, crispy onions', 45, 'Koshary'),
      dish('Koshary Large', 'Extra large portion with extra sauce', 65, 'Koshary'),
      dish('Koshary Special', 'Large portion with extra chickpeas and onions', 80, 'Koshary'),
      dish('Rice Pudding', 'Creamy rice pudding with cinnamon', 35, 'Desserts'),
      dish('Soft Drink', 'Cold can of soda', 20, 'Drinks')
    ]
  },
  {
    name: 'Sakura Sushi Bar',
    category: 'Sushi',
    description: 'Fresh sushi rolls, nigiri and ramen prepared by trained chefs.',
    rating: 4.5, deliveryTime: 40, deliveryFee: 35, isOpen: true,
    image: img('sakura-sushi-bar.jpg'),
    menu: [
      dish('California Roll (8 pcs)', 'Crab, avocado, cucumber', 210, 'Rolls'),
      dish('Salmon Nigiri (4 pcs)', 'Fresh salmon over seasoned rice', 240, 'Nigiri'),
      dish('Dragon Roll (8 pcs)', 'Shrimp tempura topped with avocado', 280, 'Rolls'),
      dish('Chicken Ramen', 'Noodle soup with chicken, egg and greens', 185, 'Ramen'),
      dish('Green Tea', 'Hot Japanese green tea', 40, 'Drinks')
    ]
  },
  {
    name: 'La Pasta Fresca',
    category: 'Italian',
    description: 'Homemade pasta and creamy sauces, cooked to order.',
    rating: 4.4, deliveryTime: 35, deliveryFee: 25, isOpen: true,
    image: img('la-pasta-fresca.jpg'),
    menu: [
      dish('Fettuccine Alfredo', 'Creamy parmesan sauce with grilled chicken', 160, 'Pasta'),
      dish('Spaghetti Bolognese', 'Slow-cooked beef ragu', 150, 'Pasta'),
      dish('Penne Arrabbiata', 'Spicy tomato and garlic sauce', 120, 'Pasta'),
      dish('Caesar Salad', 'Romaine, croutons, parmesan, Caesar dressing', 95, 'Salads'),
      dish('Panna Cotta', 'Vanilla cream with berry sauce', 75, 'Desserts')
    ]
  },
  {
    name: 'Sweet Tooth Bakery',
    category: 'Desserts',
    description: 'Cakes, waffles and crepes baked fresh every morning.',
    rating: 4.6, deliveryTime: 25, deliveryFee: 20, isOpen: true,
    image: img('sweet-tooth-bakery.jpg'),
    menu: [
      dish('Belgian Waffle', 'Waffle with chocolate sauce and strawberries', 110, 'Waffles'),
      dish('Red Velvet Slice', 'Red velvet cake with cream cheese frosting', 90, 'Cakes'),
      dish('Nutella Crepe', 'Crepe filled with Nutella and banana', 95, 'Crepes'),
      dish('Brownie', 'Warm chocolate brownie', 60, 'Cakes'),
      dish('Iced Latte', 'Cold milk coffee over ice', 65, 'Drinks')
    ]
  },
  {
    name: 'Green Bowl',
    category: 'Healthy',
    description: 'Fresh salads, grain bowls and cold-pressed juices.',
    rating: 4.3, deliveryTime: 25, deliveryFee: 20, isOpen: true,
    image: img('green-bowl.jpg'),
    menu: [
      dish('Chicken Quinoa Bowl', 'Grilled chicken, quinoa, avocado, greens', 155, 'Bowls'),
      dish('Falafel Bowl', 'Falafel, hummus, tabbouleh, tahini', 120, 'Bowls'),
      dish('Greek Salad', 'Tomato, cucumber, olives, feta', 100, 'Salads'),
      dish('Green Detox Juice', 'Apple, cucumber, spinach, lemon', 70, 'Drinks'),
      dish('Protein Smoothie', 'Banana, peanut butter, oats, milk', 85, 'Drinks')
    ]
  },
  {
    name: 'Crispy Bird',
    category: 'Chicken',
    description: 'Golden fried chicken, wings and tenders with signature dips.',
    rating: 4.5, deliveryTime: 30, deliveryFee: 25, isOpen: true,
    image: img('crispy-bird.jpg'),
    menu: [
      dish('3 Piece Meal', 'Three crispy chicken pieces with fries and coleslaw', 145, 'Meals'),
      dish('Hot Wings (8 pcs)', 'Spicy buffalo wings with ranch dip', 130, 'Wings'),
      dish('Chicken Tenders (5 pcs)', 'Crispy tenders with honey mustard', 120, 'Tenders'),
      dish('Coleslaw', 'Creamy cabbage and carrot salad', 30, 'Sides'),
      dish('Lemon Mint', 'Fresh lemon and mint drink', 40, 'Drinks')
    ]
  },
  {
    name: 'Alexandria Seafood',
    category: 'Seafood',
    description: 'Grilled and fried seafood served the Alexandrian way.',
    rating: 4.7, deliveryTime: 45, deliveryFee: 40, isOpen: true,
    image: img('alexandria-seafood.jpg'),
    menu: [
      dish('Grilled Sea Bass', 'Whole grilled fish with lemon and herbs', 320, 'Fish'),
      dish('Fried Calamari', 'Crispy calamari with tartar sauce', 180, 'Starters'),
      dish('Shrimp Tajine', 'Shrimp baked in tomato and garlic sauce', 260, 'Mains'),
      dish('Seafood Rice', 'Rice with shrimp, calamari and fish', 210, 'Mains'),
      dish('Tahini Salad', 'Classic tahini and parsley salad', 40, 'Sides')
    ]
  },
  {
    name: 'Bean There Coffee',
    category: 'Coffee',
    description: 'Specialty coffee, cold brew and light pastries.',
    rating: 4.2, deliveryTime: 20, deliveryFee: 15, isOpen: true,
    image: img('bean-there-coffee.jpg'),
    menu: [
      dish('Flat White', 'Double espresso with steamed milk', 60, 'Hot'),
      dish('Cappuccino', 'Espresso, steamed milk and foam', 55, 'Hot'),
      dish('Cold Brew', '12-hour cold brewed coffee', 70, 'Cold'),
      dish('Butter Croissant', 'Freshly baked croissant', 45, 'Pastry'),
      dish('Cheese Sandwich', 'Toasted sandwich with melted cheese', 75, 'Food')
    ]
  },
  {
    name: 'Shawarma King',
    category: 'Egyptian',
    description: 'Chicken and beef shawarma wraps with garlic sauce and pickles.',
    rating: 4.4, deliveryTime: 25, deliveryFee: 15, isOpen: true,
    image: img('shawarma-king.jpg'),
    menu: [
      dish('Chicken Shawarma Wrap', 'Chicken, garlic sauce, pickles, fries', 85, 'Wraps'),
      dish('Beef Shawarma Wrap', 'Beef, tahini, tomato, pickles', 105, 'Wraps'),
      dish('Shawarma Plate', 'Shawarma over rice with salad and sauces', 140, 'Plates'),
      dish('Garlic Dip', 'Extra garlic sauce', 15, 'Sides'),
      dish('Ayran', 'Cold salted yogurt drink', 25, 'Drinks')
    ]
  },
  {
    name: 'Taco Fiesta',
    category: 'Mexican',
    description: 'Tacos, burritos and nachos with fresh salsa and guacamole.',
    rating: 4.1, deliveryTime: 35, deliveryFee: 30, isOpen: false,
    image: img('taco-fiesta.jpg'),
    menu: [
      dish('Chicken Tacos (3 pcs)', 'Grilled chicken, salsa, cabbage', 125, 'Tacos'),
      dish('Beef Burrito', 'Beef, rice, beans, cheese', 150, 'Burritos'),
      dish('Nachos Supreme', 'Nachos with cheese, jalapeños and guacamole', 110, 'Starters'),
      dish('Guacamole', 'Fresh avocado dip', 50, 'Sides'),
      dish('Horchata', 'Sweet cinnamon rice drink', 45, 'Drinks')
    ]
  },
  {
    name: 'Mandi & Grill House',
    category: 'Grill',
    description: 'Charcoal-grilled kebab, kofta and slow-cooked mandi rice.',
    rating: 4.6, deliveryTime: 40, deliveryFee: 30, isOpen: true,
    image: img('mandi-grill-house.jpg'),
    menu: [
      dish('Chicken Mandi', 'Spiced rice with slow-cooked chicken', 175, 'Mandi'),
      dish('Mixed Grill (1 kg)', 'Kofta, kebab and tarb with bread and salad', 480, 'Grill'),
      dish('Kofta Plate', 'Four kofta skewers with rice and tahini', 165, 'Grill'),
      dish('Baba Ghanoush', 'Smoky eggplant dip', 45, 'Starters'),
      dish('Fresh Orange Juice', 'Squeezed to order', 50, 'Drinks')
    ]
  }
];
