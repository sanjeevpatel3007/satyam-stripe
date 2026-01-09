# LuxeStore - MERN E-Commerce with Stripe

A premium-styled e-commerce application built with the MERN stack (MongoDB, Express, React, Node.js) featuring Stripe Hosted Checkout and Webhooks.

## Features
- **Premium UI**: Glassmorphism, animations, and responsive design.
- **Product Catalog**: Fetched from MongoDB.
- **Cart System**: LocalStorage access for guest users.
- **Stripe Checkout**: Secure hosted payment page.
- **Order Tracking**: Webhook listening for successful payments to create Orders in Database.

## Prerequisites
- Node.js (v14+)
- MongoDB Atlas URI (or local)
- Stripe Account (Test Mode)

## Setup

### 1. Backend Setup
Navigate to the `backend` directory:
```bash
cd backend
```

Create a `.env` file with your credentials:
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
CLIENT_URL=http://localhost:5173
```
> **Note**: To get `STRIPE_WEBHOOK_SECRET` for local testing, you need to use the Stripe CLI.

Install dependencies and Seed Database:
```bash
npm install
npm run seed  # Or: node scripts/seed.js
```

Start the Server:
```bash
npm start   # Runs node server.js
# OR
npm run dev # If using nodemon
```

### 2. Frontend Setup
Navigate to the `frontend` directory:
```bash
cd frontend
```

Install dependencies:
```bash
npm install
```

Start the Development Server:
```bash
npm run dev
```

### 3. Stripe Webhook (Local Testing)
To test webhooks locally, install the [Stripe CLI](https://stripe.com/docs/stripe-cli) and run:
```bash
stripe listen --forward-to localhost:5000/api/webhook
```
Copy the `whsec_...` secret it outputs and paste it into your `backend/.env`.

## Usage
1. Open `http://localhost:5173`.
2. Add items to cart.
3. Proceed to Checkout.
4. Enter an email and click "Proceed to Payment".
5. Use Stripe Test Card: `4242 4242 4242 4242` (Any future date, any CVC).
6. Verify redirection to Success page.
7. Check MongoDB `orders` collection for the new order.
