const express = require('express');
const router = express.Router();
const controller = require('../controllers/feedback.controller');
const verifyToken = require('../middleware/auth.middleware');

// Both customers and admins can submit feedback.
router.post('/', verifyToken, controller.submitFeedback);

// --- UPDATED ---
// Both customers and admins can view feedback, but the controller will
// return different data based on their role.
router.get('/product/:productId', verifyToken, controller.getFeedbackForProduct);

module.exports = router;
