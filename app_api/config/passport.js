const passport = require('passport');
const LocalStrategy = require('passport-local').Strategy;
const User = require('../models/user');

// Configure local authentication using email and password
passport.use(new LocalStrategy(
    {
        usernameField: 'email'
    },
    async (username, password, done) => {
        try {
            const user = await User.findOne({
                email: username
            }).exec();

            // Verify that the user exists and the password is valid
            if (!user || !user.validPassword(password)) {
                return done(null, false, {
                    message: 'Invalid email or password'
                });
            }

            // Authentication successful
            return done(null, user);

        } catch (error) {
            return done(error);
        }
    }
));