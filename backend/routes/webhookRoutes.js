const express = require('express');
const { handleWebhook } = require('../controllers/webhookController');

const router = express.Router();

// Stripe requires the raw body to construct the event
router.post('/', express.raw({ type: 'application/json' }), handleWebhook);

module.exports = router;
