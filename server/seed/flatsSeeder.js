const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Flat = require('../models/Flat');

dotenv.config();


// Connect to DB if not connected
const connectAndSeed = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB connected for seeding');
    
    // Clear existing flats
    await Flat.deleteMany({});
    console.log('Cleared existing flats');
    
    const wings = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P'];
    let totalFlats = 0;
    
    for (const wing of wings) {
      for (let i = 101; i <= 120; i++) {
        const flatNumber = i.toString();
        const flatData = {
          flatNumber,
          wing,
          ownerName: `${wing}${flatNumber} Owner (TBD)`,
          ownerEmail: '',
          residents: [],
          parkingSlots: [],
          maintenanceAmount: 1000,
        };
        
        await Flat.create(flatData);
        totalFlats++;
      }
      console.log(`Seeded wing ${wing} (20 flats)`);
    }
    
    console.log(`✅ Seeding complete! Total ${totalFlats} flats across ${wings.length} wings (A-P).`);
  } catch (error) {
    console.error('❌ Seeding failed:', error.message);
  }
};

if (require.main === module) {
  connectAndSeed()
    .then(() => process.exit(0))
    .catch((err) => {
      console.error('Seeding failed:', err);
      process.exit(1);
    });
}

module.exports = connectAndSeed;

