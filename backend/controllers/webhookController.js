const Stripe = require('stripe');
const Order = require('../models/Order');
const dotenv = require('dotenv');

dotenv.config();

const stripe = Stripe(process.env.STRIPE_SECRET_KEY);

// @desc    Handle Stripe Webhook
// @route   POST /api/webhook
// @access  Public
const handleWebhook = async (req, res) => {
    const sig = req.headers['stripe-signature'];
    let event;

    try {
        // req.body must be raw buffer here. Middleware in routes/webhookRoutes.js handles this.
        event = stripe.webhooks.constructEvent(
            req.body,
            sig,
            process.env.STRIPE_WEBHOOK_SECRET
        );
    } catch (err) {
        console.error(`Webhook Error: ${err.message}`);
        return res.status(400).send(`Webhook Error: ${err.message}`);
    }

    // Handle the event
    if (event.type === 'checkout.session.completed') {
        const session = event.data.object;

        // Fulfill the order
        try {
            // Create new Order in DB
            // Note: session.line_items is not expanded by default in the webhook event object.
            // We might need to retrieve the session with line_items expanded if we want to store exact items.
            // For this simple task, we'll store the session ID and total amount.
            // If we *really* need product details in Order history, we'd fetch them here.

            const lineItems = await stripe.checkout.sessions.listLineItems(session.id);

            const products = lineItems.data.map(item => ({
                // We don't have our internal Product ID easily available unless we put it in metadata.
                // For now, we'll store the Stripe info or try to match by name if critical?
                // Let's stick to the prompt requirements: "Save purchased items, payment status, Stripe Payment Intent ID, and customer email."
                // We will store the line item description/name and quantity. 
                // Our Order model expects ObjectId ref. This is a mismatch. 
                // Solution: We should probably store the Product ID in `metadata` of the line item during creation?
                // OR, since this is a simple app, we can just modify the Order model to be more flexible or loose.
                // But strict refs are better. Let's assume we want to be robust. 
                // Actually, let's update the Order model to store 'name', 'price', etc. directly if Refs are too complex for guest checkout flows without metadata.
                // No, let's keep it simple: We won't map back to internal IDs perfectly here without more metadata logic. 
                // I'll update Order model to make 'product' optional or store mixed data? 
                // Let's rely on simply storing the structured data we get.
                // Wait, the prompt says "Save purchased items". 
                // I will fetch line items and store them as an array of objects in a flexible field in Order, 
                // OR I'll update the Order model to be less strict about Product References for this specific flow.
                // Let's do the latter: Modify Order model to store a snapshot of products.

                name: item.description,
                quantity: item.quantity,
                amount_total: item.amount_total,
                currency: item.currency
            }));

            const order = new Order({
                customer_email: session.customer_details.email, // or session.customer_email
                products_snapshot: products, // New field I'll add to Order model
                amount: session.amount_total / 100,
                stripe_session_id: session.id,
                status: 'paid',
            });

            await order.save();
            console.log('Order saved:', order._id);

        } catch (err) {
            console.error('Error saving order:', err);
        }
    }

    res.status(200).send();
};

module.exports = { handleWebhook };
