const User = require('../models/user');
const passport = require('passport');

// Register a new user
const register = async (req, res) => {
    const { name, email, password } = req.body;

    // Validate required fields
    if (!name || !email || !password) {
        return res.status(400).json({
            message: 'All fields required'
        });
    }

    try {
        // Create the user record
        const user = new User({
            name,
            email
        });

        // Hash the password before saving
        user.setPassword(password);

        await user.save();

        // Generate authentication token
        const token = user.generateJWT();

        return res.status(201).json({ token });

    } catch (error) {
        // Handle duplicate email addresses
        if (error.code === 11000) {
            return res.status(409).json({
                message: 'Email already registered'
            });
        }

        console.error('Registration error:', error);

        return res.status(500).json({
            message: 'Unable to register user'
        });
    }
};
const login = (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({
            message: 'All fields required'
        });
    }

    passport.authenticate('local', { session: false },
        (err, user, info) => {
            if (err) {
                return res.status(500).json({
                    message: 'Authentication failed'
                });
            }

            if (!user) {
                return res.status(401).json({
                    message: 'Invalid email or password'
                });
            }

            try {
                return res.status(200).json({
                    token: user.generateJWT()
                });
            } catch (error) {
                return res.status(500).json({
                    message: 'Unable to generate token'
                });
            }
        }
    )(req, res);
};
// Export authentication controllers
module.exports = {
    register,
    login
};