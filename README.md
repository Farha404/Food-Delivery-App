# Foodly - Food Delivery Web App

Foodly is a food delivery web application. Visitors can browse restaurants, filter them by cuisine, open a restaurant to see its menu, add dishes to a cart, and place an order with their name, phone number and address. The restaurant data is stored in MongoDB and served by an Express API, and an admin-style **Manage** page lets you add, edit and delete restaurants.

Built for **Web Programming, Fall 2026**, Faculty of Computers and Data Science, Alexandria University.

- **Phase 1:** front end (HTML, CSS, vanilla JavaScript), including the landing page recreated from the Premium Stays Figma design in light and dark themes.
- **Phase 2:** back end (Node.js, Express, MongoDB) connected to the Phase 1 pages with `fetch()`.

## Team

| # | Name | Student ID | Main contribution |
|---|------|-----------|-------------------|
| 1 | Shahd Hafez Tawfeek Ahmed Bakr | 2401253494 | Phase 1: design tokens (`tokens.css`, light and dark), theme toggle (`theme.js`), landing page skeleton. Phase 2: Manage page (HTML and styling). |
| 2 | Yasmin Wael Mostafa | 2401244486 | Phase 1: CSS reset, typography, buttons, navbar and hero section. Phase 2: Manage page restaurant table with list and delete. |
| 3 | Reem Salah Abdulrazik Salem | 2401252859 | Phase 1: landing page sections (Who We Are, Gallery, Features). Phase 2: Gallery. |
| 4 | Mariem Aly Mohammed Elsaeh | 2401248625 | Phase 1: landing page Accordion and Testimonials sections. Phase 2: back-end order validation fixes. |
| 5 | Yara Emad Abdel Sattar | 2401243022 | Phase 1: footer, call-to-action banner and Explore slider. Phase 2: Manage form to add and edit restaurants, with validation. |
| 6 | Farah Mohamed Ahmed | 2401242690 | Phase 1: restaurants page, restaurant cards and the mock data shape. Phase 2: restaurants listing page connected to the API. |
| 7 | Farah Hamza Ghadady Hamza | 2401247775 | Phase 1: restaurant menu page and DOM helpers. Phase 2: `api.js` fetch layer and the menu page connected to the API. |
| 8 | Carol Ashraf Nabil | 2401249354 | Phase 1: cart page, cart logic, storage and formatting helpers. Phase 2: checkout form, order placement and order tracking. |
| 9 | Fatima Ahmed Abd Elshafy | 2401248927 | Phase 1: login and register pages, form styles and validators. Phase 2: form validation updates. |
| 10 | Farha Hani Mohamed | 2401243680 | Phase 1: shared navbar and footer loader (`components.js`), About page, image assets. Phase 2: seed data (`data.js`, `seed.js`), this README, integration and final check. |

## Tech Stack

**Front end**
- HTML5, CSS3 (CSS variables for light and dark themes), vanilla JavaScript (ES modules)
- `fetch()` for all communication with the API

**Back end**
- Node.js and Express
- MongoDB with Mongoose
- `dotenv` for environment variables, `cors`, `nodemon` for development

## How to Run

### 1. Install

- [Node.js](https://nodejs.org/) (version 18 or newer)
- [MongoDB Community Server](https://www.mongodb.com/try/download/community), running locally on the default port `27017`

### 2. Environment variables

The back end reads two variables from `backend/.env`:

| Variable | Default | Meaning |
|----------|---------|---------|
| `PORT` | `3000` | Port the server listens on |
| `MONGO_URI` | `mongodb://127.0.0.1:27017/foodly` | MongoDB connection string |

Copy the example file and edit it if you need different values:

```
cd backend
copy .env.example .env 
```

The `.env` file is not committed to the repository.

### 3. Install, seed and start

```
cd backend
npm install
npm run seed
npm run dev
```

- `npm run seed` clears the restaurants collection and inserts 10 restaurants with their menus. It prints `Seeded 10 restaurants`. Orders are not touched.
- `npm run dev` starts the server with nodemon. Use `npm start` for plain Node.

Then open **http://localhost:3000**. Express serves the `frontend/` folder, so no separate front-end server is needed.

## API Routes

Base URL: `http://localhost:3000`

### Restaurants (main collection)

| Method | Route | Description |
|--------|-------|-------------|
| GET | `/api/restaurants` | Get all restaurants, newest rating first. Optional filters: `?cuisine=`, `?search=` (name), `?minRating=`, `?isOpen=true`, `?limit=` |
| GET | `/api/restaurants/:id` | Get one restaurant with its menu |
| POST | `/api/restaurants` | Add a restaurant |
| PUT | `/api/restaurants/:id` | Edit a restaurant |
| DELETE | `/api/restaurants/:id` | Delete a restaurant |

### Orders (second collection)

| Method | Route | Description |
|--------|-------|-------------|
| GET | `/api/orders` | Get all orders, newest first |
| GET | `/api/orders/:id` | Get one order (used for order tracking) |
| POST | `/api/orders` | Create an order. Body: `customerName`, `phone`, `address`, optional `notes`, and `items: [{ restaurantId, menuItemId, quantity }]`. The server reads the real prices from the database and calculates the delivery fee and total, so the client cannot fake them. |

### Errors

- **400**: missing or invalid data, or an invalid id (for example, `{ "error": "Invalid restaurant id" }`)
- **404**: restaurant or order not found, or unknown `/api` route
- **500**: unexpected server error

## Database

- **Restaurant** (main collection): name, cuisine, description, rating, delivery time, delivery fee, image, open status, and an embedded menu (each dish has a name, description, price, category and image).
- **Order** (second collection, created by the visitor): customer name, phone, address, notes, items, delivery fee, total and status.

## Pages

| Page | Path |
|------|------|
| Landing page (light and dark) | `/` |
| Restaurants listing with search and filters | `/pages/restaurants.html` |
| Restaurant menu | `/pages/restaurant.html?id=...` |
| Cart, checkout and order tracking | `/pages/cart.html` |
| Manage restaurants (add, edit, delete) | `/pages/manage.html` |
| About | `/pages/about.html` |
| Login | `/pages/login.html` |
| Register | `/pages/register.html` |

Login and register are front-end only: they validate the form, but there is no user back end.

## Screenshots

### Landing page

| Light | Dark |
|-------|------|
| ![Landing page, light](screenshots/landing-light.png) | ![Landing page, dark](screenshots/landing-dark.png) |

### Restaurants

| Light | Dark |
|-------|------|
| ![Restaurants, light](screenshots/restaurants-light.png) | ![Restaurants, dark](screenshots/restaurants-dark.png) |

### Cart

| Light | Dark |
|-------|------|
| ![Cart, light](screenshots/cart-light.png) | ![Cart, dark](screenshots/cart-dark.png) |

### Manage restaurants

| Light | Dark |
|-------|------|
| ![Manage, light](screenshots/manage-light.png) | ![Manage, dark](screenshots/manage-dark.png) |

## Project Structure

```
backend/
  server.js        Express app and all API routes
  models/          Mongoose models (Restaurant, Order)
  data.js          Seed data (10 restaurants with menus)
  seed.js          Seed script (npm run seed)
  .env.example     Example environment variables
frontend/
  index.html       Landing page
  pages/           About, restaurants, restaurant menu, cart, manage, login, register
  components/      Shared navbar and footer
  css/             base (tokens, reset, typography), components, pages
  js/              core (theme, api, cart, storage, components), pages, utils
  assets/          Images, icons and fonts
```

## Conventions

kebab-case file names, BEM class names, no hex colors outside `tokens.css`, one JavaScript file per page. Git workflow: `main` <- `feature/*`, merged by pull request.