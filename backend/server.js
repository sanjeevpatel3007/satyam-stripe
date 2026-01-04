const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');
// Routes
const productRoutes = require('./routes/productRoutes');
const paymentRoutes = require('./routes/paymentRoutes');
const webhookRoutes = require('./routes/webhookRoutes');

dotenv.config();

connectDB();

const app = express();

// Middleware
app.use(cors());

// Webhook route must be before express.json() to capture raw body
app.use('/api/webhook', webhookRoutes);

// Regular Middleware
app.use(express.json());

// Routes
app.use('/api/products', productRoutes);
app.use('/api/create-checkout-session', paymentRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
