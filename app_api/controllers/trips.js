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
//instead of promises a try catch block is implemented here
//sequential read of the code with async execution 
const tripsFindByCode = async (req, res) => {
    try { 
        const trips = await Model
            .find({ code: req.params.tripCode })
            .exec();

        if (trips.length === 0) { // prevents return of empty array from mongoose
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
module.exports = {
    tripsList,
    tripsFindByCode
};