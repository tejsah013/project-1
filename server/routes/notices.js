const express = require('express');
const router = express.Router();
const {
  getNotices,
  getNotice,
  createNotice,
  updateNotice,
  deleteNotice,
} = require('../controllers/noticeController');
const { protect, authorize } = require('../middleware/auth');

// All notice routes require authentication
router.use(protect);

// Public - none
// Admin only routes for create, update, delete
router.route('/')
  .get(getNotices)
  .post(authorize('admin'), createNotice);

router.route('/:id')
  .get(getNotice)
  .put(authorize('admin'), updateNotice)
  .delete(authorize('admin'), deleteNotice);

module.exports = router;
