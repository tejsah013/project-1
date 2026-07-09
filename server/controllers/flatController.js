const Flat = require('../models/Flat');

// @desc    Get all flats (Admin only)
// @route   GET /api/flats
// @access  Private (Admin)
exports.getFlats = async (req, res) => {
  try {
    const flats = await Flat.find().sort({ wing: 1, flatNumber: 1 });
    res.json({
      success: true,
      count: flats.length,
      flats,
    });
  } catch (error) {
    console.error('GetFlats error:', error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Get single flat
// @route   GET /api/flats/:id
// @access  Private
exports.getFlat = async (req, res) => {
  try {
    const flat = await Flat.findById(req.params.id);
    if (!flat) {
      return res.status(404).json({
        success: false,
        message: 'Flat not found',
      });
    }
    res.json({
      success: true,
      flat,
    });
  } catch (error) {
    console.error('GetFlat error:', error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Create new flat (Admin only)
// @route   POST /api/flats
// @access  Private (Admin)
exports.createFlat = async (req, res) => {
  try {
    const { flatNumber, wing, ownerName, ownerEmail, residents, parkingSlots, maintenanceAmount } = req.body;

    const flat = await Flat.create({
      flatNumber,
      wing,
      ownerName,
      ownerEmail,
      residents,
      parkingSlots,
      maintenanceAmount,
    });

    res.status(201).json({
      success: true,
      flat,
    });
  } catch (error) {
    console.error('CreateFlat error:', error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Update flat (Admin only)
// @route   PUT /api/flats/:id
// @access  Private (Admin)
exports.updateFlat = async (req, res) => {
  try {
    const { flatNumber, wing, ownerName, ownerEmail, residents, parkingSlots, maintenanceAmount } = req.body;

    const flat = await Flat.findByIdAndUpdate(
      req.params.id,
      { flatNumber, wing, ownerName, ownerEmail, residents, parkingSlots, maintenanceAmount },
      { new: true, runValidators: true }
    );

    if (!flat) {
      return res.status(404).json({
        success: false,
        message: 'Flat not found',
      });
    }

    res.json({
      success: true,
      flat,
    });
  } catch (error) {
    console.error('UpdateFlat error:', error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Delete flat (Admin only)
// @route   DELETE /api/flats/:id
// @access  Private (Admin)
exports.deleteFlat = async (req, res) => {
  try {
    const flat = await Flat.findById(req.params.id);
    if (!flat) {
      return res.status(404).json({
        success: false,
        message: 'Flat not found',
      });
    }

    await flat.deleteOne();

    res.json({
      success: true,
      message: 'Flat deleted successfully',
    });
  } catch (error) {
    console.error('DeleteFlat error:', error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
