const express = require('express');
const router = express.Router();
const {
  getComplaints,
  getComplaint,
  createComplaint,
  updateComplaint,
  deleteComplaint,
  getComplaintStats,
} = require('../controllers/complaintController');
const { protect, authorize } = require('../middleware/auth');

// All complaint routes require authentication
router.use(protect);

// Public - none

// Resident can view their own complaints, Admin can view all
router.route('/')
  .get(getComplaints)
  .post(createComplaint);

// Admin only stats
router.get('/stats', authorize('admin'), getComplaintStats);

router.route('/:id')
  .get(getComplaint)
  .put(updateComplaint)
  .delete(authorize('admin'), deleteComplaint);

module.exports = router;
