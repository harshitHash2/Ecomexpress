# Ecom API (Node.js + Express + MySQL + Sequelize)

## Setup

1. Copy `.env.example` to `.env` and fill DB and keys.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create the database in MySQL (name from .env DB_NAME).
4. Seed data:
   ```bash
   npm run seed
   ```
5. Start server:
   ```bash
   npm run dev
   ```
6. API endpoints:
   - Admin: `POST /api/admin/register`, `POST /api/admin/login`, `GET /api/admin/users`
   - Customer: `POST /api/customers/register`, `POST /api/customers/login`, `GET /api/customers/me`
   - Products: `POST /api/products` (admin), `GET /api/products`, `GET /api/products/:id`, `etc`
   - Stores: `POST /api/stores` (admin), `GET /api/stores`, `POST /api/stores/:storeId/products`, `POST /api/stores/nearby`, `etc`
   - Cart: `GET /api/cart`, `POST /api/cart/add`, `PUT /api/cart/item/:itemId`, `DELETE /api/cart/item/:itemId`, `etc`
   - Orders: `POST /api/orders/create`, `POST /api/orders/razorpay/create`, `POST /api/orders/razorpay/verify`, `etc`
   - Webhook: `POST /webhooks/razorpay`
   `etc`
## Notes

- It includes:
  - Admin & Customer auth (bcrypt + JWT)
  - Product, Brand, Category, Store models & associations.
  - Cart & Order flow with price snapshots
  - Razorpay integration (order creation, signature verification & Webhook)
  - Haversine nearby store query
  - Multer + cloudinary for product images


