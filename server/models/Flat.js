const mongoose = require('mongoose');

const flatSchema = new mongoose.Schema({
  flatNumber: {
    type: String,
    required: [true, 'Flat number is required'],
    trim: true,
  },
  wing: {
    type: String,
    required: [true, 'Wing is required'],
    trim: true,
  },
  ownerName: {
    type: String,
    trim: true,
  },
  ownerEmail: {
    type: String,
    trim: true,
  },
  residents: [{
    name: String,
    phone: String,
    email: String,
  }],
  parkingSlots: [{
    type: String,
    trim: true,
  }],
  maintenanceAmount: {
    type: Number,
    default: 1000,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Index for faster queries
flatSchema.index({ flatNumber: 1, wing: 1 }, { unique: true });

module.exports = mongoose.model('Flat', flatSchema);
