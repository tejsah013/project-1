const Notice = require('../models/Notice');

// @desc    Get all notices
// @route   GET /api/notices
// @access  Private
exports.getNotices = async (req, res) => {
  try {
    let query = { active: true };
    
    // If admin, show all notices including inactive
    if (req.user.role === 'admin') {
      query = {};
    }
    
    const notices = await Notice.find(query)
      .populate('createdBy', 'name email')
      .sort({ createdAt: -1 });
    
    res.json({
      success: true,
      count: notices.length,
      notices,
    });
  } catch (error) {
    console.error('GetNotices error:', error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Get single notice
// @route   GET /api/notices/:id
// @access  Private
exports.getNotice = async (req, res) => {
  try {
    const notice = await Notice.findById(req.params.id).populate('createdBy', 'name email');
    
    if (!notice) {
      return res.status(404).json({
        success: false,
        message: 'Notice not found',
      });
    }
    
    res.json({
      success: true,
      notice,
    });
  } catch (error) {
    console.error('GetNotice error:', error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Create notice (Admin only)
// @route   POST /api/notices
// @access  Private (Admin)
exports.createNotice = async (req, res) => {
  try {
    const { title, description, priority } = req.body;
    
    const notice = await Notice.create({
      title,
      description,
      priority,
      createdBy: req.user.id,
    });
    
    await notice.populate('createdBy', 'name email');
    
    res.status(201).json({
      success: true,
      notice,
    });
  } catch (error) {
    console.error('CreateNotice error:', error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Update notice (Admin only)
// @route   PUT /api/notices/:id
// @access  Private (Admin)
exports.updateNotice = async (req, res) => {
  try {
    const { title, description, priority, active } = req.body;
    
    const notice = await Notice.findByIdAndUpdate(
      req.params.id,
      { title, description, priority, active, updatedAt: Date.now() },
      { new: true, runValidators: true }
    ).populate('createdBy', 'name email');
    
    if (!notice) {
      return res.status(404).json({
        success: false,
        message: 'Notice not found',
      });
    }
    
    res.json({
      success: true,
      notice,
    });
  } catch (error) {
    console.error('UpdateNotice error:', error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Delete notice (Admin only)
// @route   DELETE /api/notices/:id
// @access  Private (Admin)
exports.deleteNotice = async (req, res) => {
  try {
    const notice = await Notice.findById(req.params.id);
    
    if (!notice) {
      return res.status(404).json({
        success: false,
        message: 'Notice not found',
      });
    }
    
    await notice.deleteOne();
    
    res.json({
      success: true,
      message: 'Notice deleted successfully',
    });
  } catch (error) {
    console.error('DeleteNotice error:', error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
