const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Import routes
const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/users');
const flatRoutes = require('./routes/flats');
const paymentRoutes = require('./routes/payments');
const noticeRoutes = require('./routes/notices');
const complaintRoutes = require('./routes/complaints');
const { protect, authorize } = require('./middleware/auth');
const seedFlats = require('./seed/flatsSeeder');

// Route middleware
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/flats', flatRoutes);
app.use('/api/payments', paymentRoutes);
app.use('/api/notices', noticeRoutes);
app.use('/api/complaints', complaintRoutes);

app.post('/api/seed/flats', protect, authorize('admin'), async (req, res) => {
  try {
    await seedFlats();
    res.json({ success: true, message: 'Flats seeded successfully! Check logs.' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Default route
app.get('/', (req, res) => {
  res.send('Society Management API is running');
});

// Connect to MongoDB and start server
const PORT = process.env.PORT || 5000;

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log('MongoDB connected successfully');
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  });
