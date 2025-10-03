const express = require('express');
const router = express.Router();
const controller = require('../controllers/analytics.controller');
const verifyToken = require('../middleware/auth.middleware');
const isAdmin = require('../middleware/admin.middleware'); // Import the new middleware

// --- UPDATED ---
// Only an admin can view the product analytics.
router.get('/product/:productId', [verifyToken, isAdmin], controller.getProductAnalytics);

module.exports = router;
