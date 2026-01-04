const Stripe = require('stripe');
const dotenv = require('dotenv');

dotenv.config();

const stripe = Stripe(process.env.STRIPE_SECRET_KEY);

// @desc    Create Stripe Checkout Session
// @route   POST /api/create-checkout-session
// @access  Public
const createCheckoutSession = async (req, res) => {
    const { cartItems, customerEmail, customerName, customerAddress } = req.body;

    if (!cartItems || cartItems.length === 0) {
        return res.status(400).json({ error: 'Cart is empty' });
    }

    try {
        // Create a customer with the provided details
        // Required for Indian export regulations
        const customer = await stripe.customers.create({
            email: customerEmail,
            name: customerName,
            address: customerAddress, // Expects { line1, city, state, postal_code, country }
        });

        const session = await stripe.checkout.sessions.create({
            payment_method_types: ['card'],
            mode: 'payment',
            customer: customer.id, // Use the created customer ID
            // customer_email: customerEmail, // REMOVED: Cannot specify both customer and customer_email
            billing_address_collection: 'required', // additional enforcement
            line_items: cartItems.map((item) => ({
                price_data: {
                    currency: item.currency || 'usd',
                    product_data: {
                        name: item.name,
                        images: [item.image],
                    },
                    unit_amount: Math.round(item.price * 100), // Stripe expects cents
                },
                quantity: item.qty,
            })),
            success_url: `${process.env.CLIENT_URL}/success`,
            cancel_url: `${process.env.CLIENT_URL}/cancel`,
            metadata: {
                customer_email: customerEmail,
                // We can store product IDs here if needed for reconstruction, but line_items is usually enough for simple cases.
                // However, webhooks give us the session, we might want to expand line_items to store in Order.
                // For simplicity, we'll verify payment in webhook.
            },
        });

        res.json({ url: session.url });
    } catch (error) {
        console.error('Error creating checkout session:', error);
        res.status(500).json({ error: error.message });
    }
};

module.exports = { createCheckoutSession };
