// Dishes without a photo have no image on purpose: the menu page skips a missing image.

module.exports = [
  {
    name: 'Koshary El Tahrir',
    cuisine: 'Egyptian',
    description: 'Classic Egyptian koshary and baladi street food.',
    rating: 4.6,
    etaMin: 25,
    deliveryFee: 15,
    image: '/assets/images/resto_1.jpg',
    galleryImage: '/assets/images/image_5.jpg',
    isOpen: true,
    menu: [
      { name: 'Koshary Large', description: 'Rice, lentils, pasta, crispy onions', price: 45, category: 'Mains', image: '/assets/images/dish-101.jpg' },
      { name: 'Hawawshi', description: 'Spiced beef baked in baladi bread', price: 70, category: 'Mains', image: '/assets/images/dish-102.jpg' },
      { name: 'Koshary Small', description: 'Smaller portion with extra tomato sauce', price: 30, category: 'Mains' },
      { name: 'Rice Pudding', description: 'Creamy Egyptian rice pudding with cinnamon', price: 25, category: 'Desserts' }
    ]
  },
  {
    name: 'Burger Alley',
    cuisine: 'Burgers',
    description: 'Smash burgers, crispy fries and thick shakes.',
    rating: 4.4,
    etaMin: 30,
    deliveryFee: 20,
    image: '/assets/images/resto_2.jpg',
    galleryImage: '/assets/images/image_2.jpg',
    isOpen: true,
    menu: [
      { name: 'Classic Cheeseburger', description: 'Beef patty, cheddar, pickles', price: 95, category: 'Burgers', image: '/assets/images/dish-201.jpg' },
      { name: 'Fries', description: 'Crispy salted fries', price: 35, category: 'Sides', image: '/assets/images/dish-202.jpg' },
      { name: 'Bacon Smash Burger', description: 'Double smash patty, bacon, American cheese', price: 125, category: 'Burgers' },
      { name: 'Chocolate Milkshake', description: 'Thick shake with chocolate sauce', price: 60, category: 'Drinks' }
    ]
  },
  {
    name: 'Pizza Napoli',
    cuisine: 'Italian',
    description: 'Wood-fired pizza and fresh pasta, made to order.',
    rating: 4.7,
    etaMin: 35,
    deliveryFee: 25,
    image: '/assets/images/resto_3.jpg',
    galleryImage: '/assets/images/image_3.jpg',
    isOpen: true,
    menu: [
      { name: 'Margherita', description: 'Tomato, mozzarella, basil', price: 120, category: 'Pizza', image: '/assets/images/dish-301.jpg' },
      { name: 'Penne Arrabbiata', description: 'Spicy tomato sauce, garlic, parsley', price: 105, category: 'Pasta', image: '/assets/images/dish-302.jpg' },
      { name: 'Pepperoni Pizza', description: 'Tomato, mozzarella, spicy pepperoni', price: 145, category: 'Pizza' },
      { name: 'Caesar Salad', description: 'Romaine, parmesan, croutons, Caesar dressing', price: 80, category: 'Starters' }
    ]
  },
  {
    name: 'Sushi Nile',
    cuisine: 'Japanese',
    description: 'Hand-rolled sushi and warm ramen bowls.',
    rating: 4.5,
    etaMin: 40,
    deliveryFee: 30,
    image: '/assets/images/resto_4.jpg',
    galleryImage: '/assets/images/image_4.jpg',
    isOpen: true,
    menu: [
      { name: 'Salmon Roll (8 pcs)', description: 'Fresh salmon, avocado, nori', price: 150, category: 'Sushi', image: '/assets/images/dish-401.jpg' },
      { name: 'Chicken Ramen', description: 'Rich broth, noodles, soft egg', price: 130, category: 'Ramen', image: '/assets/images/dish-402.jpg' },
      { name: 'California Roll (8 pcs)', description: 'Crab, cucumber, avocado, sesame', price: 135, category: 'Sushi' },
      { name: 'Edamame', description: 'Steamed soybeans with sea salt', price: 50, category: 'Starters' }
    ]
  },
  {
    name: 'Sweet Tooth Bakery',
    cuisine: 'Desserts',
    description: 'Fresh cakes, waffles, crepes and ice cream.',
    rating: 4.8,
    etaMin: 20,
    deliveryFee: 0,
    image: '/assets/images/resto_5.jpg',
    isOpen: true,
    menu: [
      { name: 'Belgian Waffle', description: 'Warm waffle, chocolate sauce, strawberries', price: 85, category: 'Waffles', image: '/assets/images/dish-501.jpg' },
      { name: 'Chocolate Lava Cake', description: 'Molten centre, vanilla ice cream', price: 75, category: 'Cakes', image: '/assets/images/dish-502.jpg' },
      { name: 'Red Velvet Slice', description: 'Red velvet cake with cream cheese frosting', price: 65, category: 'Cakes' },
      { name: 'Vanilla Ice Cream (3 scoops)', description: 'Classic vanilla with a cone or cup', price: 55, category: 'Ice Cream' }
    ]
  },
  {
    name: 'Cairo Grill House',
    cuisine: 'Egyptian',
    description: 'Charcoal kebab, kofta and grilled chicken.',
    rating: 4.3,
    etaMin: 45,
    deliveryFee: 25,
    image: '/assets/images/resto_6.jpg',
    isOpen: true,
    menu: [
      { name: 'Mixed Grill (1 kg)', description: 'Kofta, kebab and grilled chicken', price: 320, category: 'Grills', image: '/assets/images/dish-601.jpg' },
      { name: 'Kofta Sandwich', description: 'Grilled kofta, tahini, salad', price: 60, category: 'Sandwiches', image: '/assets/images/dish-602.jpg' },
      { name: 'Grilled Chicken (half)', description: 'Charcoal chicken with garlic sauce and rice', price: 130, category: 'Grills' },
      { name: 'Baba Ghanoush', description: 'Smoked eggplant dip with warm bread', price: 40, category: 'Starters' }
    ]
  },
  {
    name: 'Big Stack Burgers',
    cuisine: 'Burgers',
    description: 'Loaded double burgers and chicken sandwiches.',
    rating: 4.1,
    etaMin: 35,
    deliveryFee: 15,
    image: '/assets/images/resto_7.jpg',
    isOpen: true,
    menu: [
      { name: 'Double Stack Burger', description: 'Two patties, cheese, special sauce', price: 140, category: 'Burgers', image: '/assets/images/dish-701.jpg' },
      { name: 'Crispy Chicken Sandwich', description: 'Fried chicken, slaw, mayo', price: 90, category: 'Sandwiches', image: '/assets/images/dish-702.jpg' },
      { name: 'Onion Rings', description: 'Beer-battered onion rings with dip', price: 45, category: 'Sides' },
      { name: 'Lemon Mint Juice', description: 'Fresh lemon blended with mint', price: 35, category: 'Drinks' }
    ]
  },
  {
    name: 'La Pasta Casa',
    cuisine: 'Italian',
    description: 'Creamy pasta, lasagna and tiramisu.',
    rating: 4.2,
    etaMin: 30,
    deliveryFee: 20,
    image: '/assets/images/resto_8.jpg',
    isOpen: true,
    menu: [
      { name: 'Fettuccine Alfredo', description: 'Creamy parmesan sauce, chicken', price: 115, category: 'Pasta', image: '/assets/images/dish-801.jpg' },
      { name: 'Tiramisu', description: 'Coffee-soaked layers, mascarpone', price: 70, category: 'Desserts', image: '/assets/images/dish-802.jpg' },
      { name: 'Beef Lasagna', description: 'Layered pasta, beef ragu, bechamel, mozzarella', price: 135, category: 'Pasta' },
      { name: 'Garlic Bread', description: 'Toasted baguette with garlic butter', price: 40, category: 'Starters' }
    ]
  },
  {
    name: 'Tokyo Bento',
    cuisine: 'Japanese',
    description: 'Bento boxes, teriyaki and fresh gyoza.',
    rating: 4.3,
    etaMin: 35,
    deliveryFee: 25,
    image: '/assets/images/resto_4.jpg',
    isOpen: true,
    menu: [
      { name: 'Chicken Teriyaki Bento', description: 'Teriyaki chicken, rice, salad, miso soup', price: 140, category: 'Bento' },
      { name: 'Gyoza (6 pcs)', description: 'Pan-fried dumplings with dipping sauce', price: 80, category: 'Starters' },
      { name: 'Beef Udon', description: 'Thick noodles, sliced beef, soy broth', price: 125, category: 'Noodles' },
      { name: 'Green Tea', description: 'Hot Japanese green tea', price: 25, category: 'Drinks' }
    ]
  },
  {
    name: 'Crepe & Co.',
    cuisine: 'Desserts',
    description: 'Sweet and savoury crepes made to order.',
    rating: 4.2,
    etaMin: 25,
    deliveryFee: 10,
    image: '/assets/images/resto_5.jpg',
    isOpen: true,
    menu: [
      { name: 'Nutella Banana Crepe', description: 'Crepe with Nutella and sliced banana', price: 70, category: 'Sweet Crepes' },
      { name: 'Cheese & Turkey Crepe', description: 'Melted cheese, smoked turkey, lettuce', price: 85, category: 'Savoury Crepes' },
      { name: 'Strawberry Cream Crepe', description: 'Fresh strawberries and whipped cream', price: 75, category: 'Sweet Crepes' },
      { name: 'Iced Coffee', description: 'Cold brew coffee with milk and ice', price: 45, category: 'Drinks' }
    ]
  }
];