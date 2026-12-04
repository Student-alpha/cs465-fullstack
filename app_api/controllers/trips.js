const mongoose = require('mongoose');
require('../models/travlr');
const Model = mongoose.model('trips');

// GET: /api/trips - Lists all trips
const tripsList = async (req, res) => {
    try {
        const trips = await Model
            .find({})
            .exec();

        return res.status(200).json(trips);
    } catch (err) {
        return res.status(500).json({
            message: err.message
        });
    }
};

// GET: /api/trips/:tripCode - Returns a specific trip
// Instead of promise chaining, a try catch block is implemented here
// Sequential read of the code with async execution
const tripsFindByCode = async (req, res) => {
    try {
        const trips = await Model
            .find({ code: req.params.tripCode })
            .exec();

        if (trips.length === 0) {
            // Prevents return of empty array from mongoose
            return res.status(404).json({
                message: 'Trip not found'
            });
        }

        return res.status(200).json(trips);
    } catch (err) {
        return res.status(500).json({
            message: err.message
        });
    }
};

// POST: /api/trips - Creates a new trip
const tripsAddTrip = async (req, res) => {
    try {
        const trip = await Model.create({
            code: req.body.code,
            name: req.body.name,
            length: req.body.length,
            start: req.body.start,
            resort: req.body.resort,
            perPerson: req.body.perPerson,
            image: req.body.image,
            description: req.body.description
        });

        return res.status(201).json(trip);

    } catch (error) {
        console.error('Error creating trip:', error);

        if (error.name === 'ValidationError') {
            return res.status(400).json({
                message: error.message
            });
        }

        if (error.code === 11000) {
            return res.status(409).json({
                message: 'Trip code already exists.'
            });
        }

        return res.status(500).json({
            message: 'Unable to create trip.'
        });
    }
};
// PUT: /api/trips/:tripCode - Updates an existing trip
const tripsUpdateTrip = async (req, res) => {
    try {
        const trip = await Model
            .findOneAndUpdate(
                { code: req.params.tripCode },
                {
                    code: req.body.code,
                    name: req.body.name,
                    length: req.body.length,
                    start: req.body.start,
                    resort: req.body.resort,
                    perPerson: req.body.perPerson,
                    image: req.body.image,
                    description: req.body.description
                },
                {
                    new: true,
                    runValidators: true
                }
            )
            .exec();

        if (!trip) {
            return res.status(404).json({
                message: 'Trip not found'
            });
        }

        return res.status(200).json(trip);

    } catch (error) {
        console.error('Error updating trip:', error);

        if (error.name === 'ValidationError') {
            return res.status(400).json({
                message: error.message
            });
        }

        if (error.code === 11000) {
            return res.status(409).json({
                message: 'Trip code already exists.'
            });
        }

        return res.status(500).json({
            message: 'Unable to update trip.'
        });
    }
};
// DELETE: /api/trips/:tripCode - Removes an existing trip
const tripsDeleteTrip = async (req, res) => {
    try {
        const trip = await Model
            .findOneAndDelete({
                code: req.params.tripCode
            })
            .exec();

        if (!trip) {
            return res.status(404).json({
                message: 'Trip not found'
            });
        }

        return res.status(200).json({
            message: 'Trip successfully deleted',
            trip: trip
        });

    } catch (error) {
        console.error('Error deleting trip:', error);

        return res.status(500).json({
            message: 'Unable to delete trip.'
        });
    }
};
module.exports = {
    tripsList,
    tripsFindByCode,
    tripsAddTrip,
    tripsUpdateTrip,
    tripsDeleteTrip
};