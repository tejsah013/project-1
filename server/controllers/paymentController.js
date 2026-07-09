const Payment = require('../models/Payment');
const User = require('../models/User');

// @desc    Get all payments (Admin) or user payments (Resident)
// @route   GET /api/payments
// @access  Private
exports.getPayments = async (req, res) => {
  try {
    let query = {};
    
    // If resident, only show their payments
    if (req.user.role === 'resident') {
      query = { userId: req.user.id };
    }
    
    const payments = await Payment.find(query)
      .populate('userId', 'name email')
      .sort({ createdAt: -1 });
    
    res.json({
      success: true,
      count: payments.length,
      payments,
    });
  } catch (error) {
    console.error('GetPayments error:', error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Get single payment
// @route   GET /api/payments/:id
// @access  Private
exports.getPayment = async (req, res) => {
  try {
    const payment = await Payment.findById(req.params.id).populate('userId', 'name email');
    
    if (!payment) {
      return res.status(404).json({
        success: false,
        message: 'Payment not found',
      });
    }
    
    // Check if user is admin or the payment owner
    if (req.user.role !== 'resident' || payment.userId._id.toString() !== req.user.id) {
      return res.json({
        success: true,
        payment,
      });
    }
    
    res.json({
      success: true,
      payment,
    });
  } catch (error) {
    console.error('GetPayment error:', error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Create payment (Admin only or resident self-pay)
// @route   POST /api/payments
// @access  Private
exports.createPayment = async (req, res) => {
  try {
    const { userId, flatNumber, wing, amount, month, year, paymentMethod, transactionId } = req.body;
    
    // If resident, use their own ID
    const paymentUserId = req.user.role === 'resident' ? req.user.id : userId;
    
    // Check if payment already exists for this month/year
    const existingPayment = await Payment.findOne({
      userId: paymentUserId,
      month,
      year,
    });
    
    if (existingPayment) {
      return res.status(400).json({
        success: false,
        message: 'Payment already exists for this month and year',
      });
    }
    
    const payment = await Payment.create({
      userId: paymentUserId,
      flatNumber: flatNumber || req.user.flatNumber,
      wing: wing || req.user.wing,
      amount,
      month,
      year,
      status: 'paid',
      paymentDate: new Date(),
      paymentMethod,
      transactionId,
    });
    
    res.status(201).json({
      success: true,
      payment,
    });
  } catch (error) {
    console.error('CreatePayment error:', error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Update payment status
// @route   PUT /api/payments/:id
// @access  Private
exports.updatePayment = async (req, res) => {
  try {
    const { status, paymentMethod, transactionId } = req.body;
    
    const payment = await Payment.findById(req.params.id);
    
    if (!payment) {
      return res.status(404).json({
        success: false,
        message: 'Payment not found',
      });
    }
    
    payment.status = status || payment.status;
    payment.paymentMethod = paymentMethod || payment.paymentMethod;
    payment.transactionId = transactionId || payment.transactionId;
    
    if (status === 'paid') {
      payment.paymentDate = new Date();
    }
    
    await payment.save();
    
    res.json({
      success: true,
      payment,
    });
  } catch (error) {
    console.error('UpdatePayment error:', error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Delete payment (Admin only)
// @route   DELETE /api/payments/:id
// @access  Private (Admin)
exports.deletePayment = async (req, res) => {
  try {
    const payment = await Payment.findById(req.params.id);
    
    if (!payment) {
      return res.status(404).json({
        success: false,
        message: 'Payment not found',
      });
    }
    
    await payment.deleteOne();
    
    res.json({
      success: true,
      message: 'Payment deleted successfully',
    });
  } catch (error) {
    console.error('DeletePayment error:', error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Get payment statistics (Admin only)
// @route   GET /api/payments/stats
// @access  Private (Admin)
exports.getPaymentStats = async (req, res) => {
  try {
    const totalPayments = await Payment.countDocuments();
    const paidPayments = await Payment.countDocuments({ status: 'paid' });
    const pendingPayments = await Payment.countDocuments({ status: 'pending' });
    const overduePayments = await Payment.countDocuments({ status: 'overdue' });
    
    const paidAmount = await Payment.aggregate([
      { $match: { status: 'paid' } },
      { $group: { _id: null, total: { $sum: '$amount' } } }
    ]);
    
    res.json({
      success: true,
      stats: {
        totalPayments,
        paidPayments,
        pendingPayments,
        overduePayments,
        totalCollected: paidAmount[0]?.total || 0,
      },
    });
  } catch (error) {
    console.error('GetPaymentStats error:', error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
