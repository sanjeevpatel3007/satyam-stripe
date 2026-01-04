const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
    customer_email: {
        type: String,
        required: true,
    },
    // We keep the original 'products' array if we want to link valid internal products,
    // but for a Guest Checkout via Stripe Webhook without complex metadata syncing, 
    // storing a snapshot is often reliable.
    products: [
        {
            product: {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'Product',
            },
            quantity: {
                type: Number,
                default: 1,
            },
        },
    ],
    // New flexible field for Stripe line items
    products_snapshot: [
        {
            name: String,
            quantity: Number,
            amount_total: Number,
            currency: String,
        }
    ],
    amount: {
        type: Number,
        required: true,
    },
    stripe_session_id: {
        type: String,
        required: true,
        unique: true,
    },
    status: {
        type: String,
        enum: ['pending', 'paid', 'failed'],
        default: 'pending',
    },
}, {
    timestamps: true,
});

const Order = mongoose.model('Order', orderSchema);

module.exports = Order;
