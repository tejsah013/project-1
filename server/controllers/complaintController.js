const Complaint = require('../models/Complaint');

// @desc    Get all complaints (Admin) or user complaints (Resident)
// @route   GET /api/complaints
// @access  Private
exports.getComplaints = async (req, res) => {
  try {
    let query = {};
    
    // If resident, only show their complaints
    if (req.user.role === 'resident') {
      query = { userId: req.user.id };
    }
    
    const complaints = await Complaint.find(query)
      .populate('userId', 'name email flatNumber wing')
      .sort({ createdAt: -1 });
    
    res.json({
      success: true,
      count: complaints.length,
      complaints,
    });
  } catch (error) {
    console.error('GetComplaints error:', error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Get single complaint
// @route   GET /api/complaints/:id
// @access  Private
exports.getComplaint = async (req, res) => {
  try {
    const complaint = await Complaint.findById(req.params.id).populate('userId', 'name email flatNumber wing');
    
    if (!complaint) {
      return res.status(404).json({
        success: false,
        message: 'Complaint not found',
      });
    }
    
    res.json({
      success: true,
      complaint,
    });
  } catch (error) {
    console.error('GetComplaint error:', error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Create complaint (Resident) or any (Admin)
// @route   POST /api/complaints
// @access  Private
exports.createComplaint = async (req, res) => {
  try {
    const { flatNumber, wing, category, description, userId } = req.body;
    
    // If resident, use their own details
    const complaintData = {
      flatNumber: flatNumber || req.user.flatNumber,
      wing: wing || req.user.wing,
      category,
      description,
      userId: req.user.role === 'resident' ? req.user.id : userId,
    };
    
    const complaint = await Complaint.create(complaintData);
    
    await complaint.populate('userId', 'name email flatNumber wing');
    
    res.status(201).json({
      success: true,
      complaint,
    });
  } catch (error) {
    console.error('CreateComplaint error:', error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Update complaint (Admin can update status/response)
// @route   PUT /api/complaints/:id
// @access  Private
exports.updateComplaint = async (req, res) => {
  try {
    const { status, adminResponse } = req.body;
    
    const complaint = await Complaint.findById(req.params.id);
    
    if (!complaint) {
      return res.status(404).json({
        success: false,
        message: 'Complaint not found',
      });
    }
    
    // Only admin can update status and adminResponse
    if (req.user.role === 'admin') {
      complaint.status = status || complaint.status;
      complaint.adminResponse = adminResponse || complaint.adminResponse;
      
      if (status === 'resolved') {
        complaint.resolvedAt = new Date();
      }
    }
    
    complaint.updatedAt = Date.now();
    await complaint.save();
    
    await complaint.populate('userId', 'name email flatNumber wing');
    
    res.json({
      success: true,
      complaint,
    });
  } catch (error) {
    console.error('UpdateComplaint error:', error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Delete complaint (Admin only)
// @route   DELETE /api/complaints/:id
// @access  Private (Admin)
exports.deleteComplaint = async (req, res) => {
  try {
    const complaint = await Complaint.findById(req.params.id);
    
    if (!complaint) {
      return res.status(404).json({
        success: false,
        message: 'Complaint not found',
      });
    }
    
    await complaint.deleteOne();
    
    res.json({
      success: true,
      message: 'Complaint deleted successfully',
    });
  } catch (error) {
    console.error('DeleteComplaint error:', error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Get complaint statistics (Admin only)
// @route   GET /api/complaints/stats
// @access  Private (Admin)
exports.getComplaintStats = async (req, res) => {
  try {
    const totalComplaints = await Complaint.countDocuments();
    const pendingComplaints = await Complaint.countDocuments({ status: 'pending' });
    const inProgressComplaints = await Complaint.countDocuments({ status: 'in-progress' });
    const resolvedComplaints = await Complaint.countDocuments({ status: 'resolved' });
    const rejectedComplaints = await Complaint.countDocuments({ status: 'rejected' });
    
    res.json({
      success: true,
      stats: {
        totalComplaints,
        pendingComplaints,
        inProgressComplaints,
        resolvedComplaints,
        rejectedComplaints,
      },
    });
  } catch (error) {
    console.error('GetComplaintStats error:', error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
