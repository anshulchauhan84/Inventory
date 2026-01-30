const express = require('express');
const router = express.Router();
const {
    getAllInventory,
    getInventoryById,
    createInventory,
    updateInventory,
    deleteInventory
} = require('../controllers/inventoryController');
const { protect, authorize } = require('../middleware/auth');
const { createLimiter } = require('../middleware/rateLimiter');

// Public routes (require authentication)
router.get('/', protect, getAllInventory);
router.get('/:id', protect, getInventoryById);

// Admin only routes
router.post('/', protect, authorize('admin'), createLimiter, createInventory);
router.put('/:id', protect, authorize('admin'), updateInventory);
router.delete('/:id', protect, authorize('admin'), deleteInventory);

module.exports = router;