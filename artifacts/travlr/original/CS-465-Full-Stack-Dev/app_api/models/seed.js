// Bring in the DB connection and the Trip schema.
const mongoose = require('./db');
const Trip = require('./travlr');
const fs = require('fs');
const path = require('path');

// Read seed data from the JSON file.
const tripsPath = path.join(__dirname, '..', '..', 'data', 'trips.json');
const trips = JSON.parse(fs.readFileSync(tripsPath, 'utf8'));

// Delete existing records, then insert the seed data.
const seedDB = async () => {
  await Trip.deleteMany({});
  await Trip.insertMany(trips);
};

mongoose.connection.once('open', async () => {
  try {
    await seedDB();
    console.log(`Seeded ${trips.length} trip records.`);
  } catch (err) {
    console.error('Database seed failed:', err);
    process.exitCode = 1;
  } finally {
    await mongoose.connection.close();
  }
});
