const express = require('express');
const router = express.Router();
const controller = require('../controllers/product.controller');
const verifyToken = require('../middleware/auth.middleware');
const isAdmin = require('../middleware/admin.middleware'); // Import the new middleware

// --- UPDATED ---
// Only an admin can create a new product. We use an array of middleware.
// The request will first be checked by verifyToken, then by isAdmin.
router.post('/', [verifyToken, isAdmin], controller.createProduct);

// Anyone who is logged in can see all products.
router.get('/', verifyToken, controller.getAllProducts);

module.exports = router;
