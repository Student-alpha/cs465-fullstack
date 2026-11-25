
const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');

const dbURI = 'mongodb://127.0.0.1/travlr';

// Import the Trip model
const Trip = require('./travlr');

// Load the JSON data
const trips = JSON.parse(
    fs.readFileSync(
        path.join(__dirname, '../../data/trips.json'),
        'utf8'
    )
);

async function seedDB() {
    try {
        await mongoose.connect(dbURI);
        console.log('Connected to MongoDB');

        // Remove existing trips
        await Trip.deleteMany({});
        console.log('Existing trips removed');

        // Insert new trips
        await Trip.insertMany(trips);
        console.log(`${trips.length} trips inserted successfully`);

    } catch (err) {
        console.error('Database seeding error:', err);
    } finally {
        await mongoose.disconnect();
        console.log('Disconnected from MongoDB');
    }
}

seedDB();
