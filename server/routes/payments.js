const express = require('express');
const router = express.Router();
const {
  getPayments,
  getPayment,
  createPayment,
  updatePayment,
  deletePayment,
  getPaymentStats,
} = require('../controllers/paymentController');
const { protect, authorize } = require('../middleware/auth');

// All payment routes require authentication
router.use(protect);

// Public - none

// Resident can view their own payments, Admin can view all
router.route('/')
  .get(getPayments)
  .post(createPayment);

// Admin only stats
router.get('/stats', authorize('admin'), getPaymentStats);

router.route('/:id')
  .get(getPayment)
  .put(updatePayment)
  .delete(authorize('admin'), deletePayment);

module.exports = router;
