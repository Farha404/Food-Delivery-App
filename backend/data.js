// Seed data (used only by seed.js). Prices are in EGP.
// The first 8 restaurants are the same ones as the Phase 1 mock data.
// Dish images are left empty on purpose: the pages must handle a missing image.

module.exports = [
  {
    name: 'Koshary El Tahrir',
    cuisine: 'Egyptian',
    description: 'Classic Egyptian koshary and baladi street food.',
    rating: 4.6,
    etaMin: 25,
    deliveryFee: 15,
    image: '/assets/images/resto_1.jpg',
    isOpen: true,
    menu: [
      {
        name: 'Koshary Large',
        description: 'Rice, lentils, pasta, crispy onions',
        price: 45
      },
      {
        name: 'Hawawshi',
        description: 'Spiced beef baked in baladi bread',
        price: 70
      }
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
    isOpen: true,
    menu: [
      {
        name: 'Classic Cheeseburger',
        description: 'Beef patty, cheddar, pickles',
        price: 95
      },
      {
        name: 'Fries',
        description: 'Crispy salted fries',
        price: 35
      }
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
    isOpen: true,
    menu: [
      {
        name: 'Margherita',
        description: 'Tomato, mozzarella, basil',
        price: 120
      },
      {
        name: 'Penne Arrabbiata',
        description: 'Spicy tomato sauce, garlic, parsley',
        price: 105
      }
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
    isOpen: true,
    menu: [
      {
        name: 'Salmon Roll (8 pcs)',
        description: 'Fresh salmon, avocado, nori',
        price: 150
      },
      {
        name: 'Chicken Ramen',
        description: 'Rich broth, noodles, soft egg',
        price: 130
      }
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
      {
        name: 'Belgian Waffle',
        description: 'Warm waffle, chocolate sauce, strawberries',
        price: 85
      },
      {
        name: 'Chocolate Lava Cake',
        description: 'Molten centre, vanilla ice cream',
        price: 75
      }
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
      {
        name: 'Mixed Grill (1 kg)',
        description: 'Kofta, kebab and grilled chicken',
        price: 320
      },
      {
        name: 'Kofta Sandwich',
        description: 'Grilled kofta, tahini, salad',
        price: 60
      }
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
      {
        name: 'Double Stack Burger',
        description: 'Two patties, cheese, special sauce',
        price: 140
      },
      {
        name: 'Crispy Chicken Sandwich',
        description: 'Fried chicken, slaw, mayo',
        price: 90
      }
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
      {
        name: 'Fettuccine Alfredo',
        description: 'Creamy parmesan sauce, chicken',
        price: 115
      },
      {
        name: 'Tiramisu',
        description: 'Coffee-soaked layers, mascarpone',
        price: 70
      }
    ]
  },
  {
    name: 'Tokyo Bento',
    cuisine: 'Japanese',
    rating: 4.3,
    etaMin: 35,
    deliveryFee: 25,
    image: '/assets/images/resto_4.jpg',
    description: 'Bento boxes, teriyaki and fresh gyoza.',
    menu: [
      {
        name: 'Chicken Teriyaki Bento',
        description: 'Teriyaki chicken, rice, salad, miso soup',
        price: 140
      },
      {
        name: 'Gyoza (6 pcs)',
        description: 'Pan-fried dumplings with dipping sauce',
        price: 80
      }
    ],
    isOpen: true
  },
  {
    name: 'Crepe & Co.',
    cuisine: 'Desserts',
    rating: 4.2,
    etaMin: 25,
    deliveryFee: 10,
    image: '/assets/images/resto_5.jpg',
    description: 'Sweet and savoury crepes made to order.',
    menu: [
      {
        name: 'Nutella Banana Crepe',
        description: 'Crepe with Nutella and sliced banana',
        price: 70
      },
      {
        name: 'Cheese & Turkey Crepe',
        description: 'Melted cheese, smoked turkey, lettuce',
        price: 85
      }
    ],
    isOpen: true
  }
];
