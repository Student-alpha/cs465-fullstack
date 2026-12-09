const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');

const tripsController = require('../controllers/trips');
const authController = require('../controllers/authentication');

// Middleware to authenticate JWTs
function authenticateJWT(req, res, next) {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
        return res.status(401).json({
            message: 'Authorization header required'
        });
    }

    const [scheme, token, ...extra] = authHeader.split(' ');

    if (scheme !== 'Bearer' || !token || extra.length) {
        return res.status(401).json({
            message: 'Invalid authorization header'
        });
    }

    try {
        req.auth = jwt.verify(token, process.env.JWT_SECRET, {
            algorithms: ['HS256']
        });
    } catch (error) {
        return res.status(401).json({
            message: 'Invalid or expired token'
        });
    }

    next();
}

// Register a new user
router
    .route('/register')
    .post(authController.register);

// Authenticate an existing user
router
    .route('/login')
    .post(authController.login);

// Retrieve all trips or create a new trip
router
    .route('/trips')
    .get(tripsController.tripsList)
    .post(authenticateJWT, tripsController.tripsAddTrip);

// Retrieve, update, or delete a specific trip
router
    .route('/trips/:tripCode')
    .get(tripsController.tripsFindByCode)
    .put(authenticateJWT, tripsController.tripsUpdateTrip)
    .delete(authenticateJWT, tripsController.tripsDeleteTrip);

module.exports = router;
