# Shopzon — Amazon-inspired MERN e-commerce demo

A learning project built with MongoDB, Express, React and Node.js. It is an original demo storefront inspired by common marketplace patterns; it is not affiliated with Amazon.

## Included
- Product listing, search and category filtering
- Product detail pages
- Register/login with bcrypt password hashing and JWT
- Persistent browser cart and wishlist
- Checkout with Cash on Delivery
- Orders stored in MongoDB, order history
- Admin product create/update/delete
- Stock validation and decrement when an order is placed
- Responsive layout

## Requirements
- Node.js 18 or newer
- MongoDB Community Server running locally, or a MongoDB Atlas connection string
- npm

## 1. Start MongoDB
For local MongoDB, start the MongoDB service. Alternatively create a free MongoDB Atlas cluster and copy its connection string.

## 2. Configure and start backend
Open a terminal in the project root:

```bash
cd backend
npm install
```

Copy `.env.example` to `.env`, then edit `MONGO_URI` and `JWT_SECRET`.

```bash
npm run seed
npm run dev
```

The API runs at `http://localhost:5000`. Test `http://localhost:5000/api/health`.
Seed data is stored in `backend/database.json`; edit this file to change the default products or demo admin details.

**Demo admin:** `admin@example.com`  
**Password:** `Admin123!`

Change this password and JWT secret before any deployment. The seed command resets the products collection each time it runs.

## 3. Start frontend
Open a second terminal:

```bash
cd frontend
npm install
```

Copy `.env.example` to `.env` if you need a different backend URL, then:

```bash
npm run dev
```

Open `http://localhost:5173`.

## API endpoints

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | `/api/auth/register` | Public | Create account |
| POST | `/api/auth/login` | Public | Login |
| GET | `/api/auth/me` | User | Current user |
| GET | `/api/products` | Public | List/search/filter products |
| GET | `/api/products/:id` | Public | Product detail |
| POST | `/api/products` | Admin | Create product |
| PUT | `/api/products/:id` | Admin | Update product |
| DELETE | `/api/products/:id` | Admin | Delete product |
| POST | `/api/orders` | User | Place order |
| GET | `/api/orders/mine` | User | My orders |
| GET | `/api/orders` | Admin | All orders |
| PUT | `/api/orders/:id` | Admin | Update order status |

## Important limitations before production
This is a functional educational starter, not a production Amazon replacement. It does not include a real payment gateway, image upload service, email verification/password reset, shipping carrier integration, tax calculation, review submission, rate limiting, refresh-token rotation, or production-grade inventory transactions. Add those before taking real customer orders. Use HTTPS, secure cookie-based auth, input validation, request rate limits, logging, backups, and MongoDB transactions for a production deployment.

## How the frontend and backend connect
React calls the Express REST API through `frontend/src/api.js` (Axios). Express routes call controllers; controllers read/write MongoDB through Mongoose models. The login API returns a JWT, and Axios attaches it as a Bearer token for protected requests.
