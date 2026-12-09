const mongoose = require('mongoose');
const crypto = require('crypto');
const jwt = require('jsonwebtoken');

// Define the user schema
const userSchema = new mongoose.Schema({
    email: {
        type: String,
        unique: true,
        required: true
    },
    name: {
        type: String,
        required: true
    },
    hash: String,
    salt: String
});
// Generate a random salt and hash the user's password
userSchema.methods.setPassword = function(password) {
    this.salt = crypto.randomBytes(16).toString('hex');

    this.hash = crypto.pbkdf2Sync(
        password,
        this.salt,
        210000,
        64,
        'sha512'
    ).toString('hex');
};
// Verify the submitted password against the stored hash
userSchema.methods.validPassword = function(password) {
    const hash = crypto.pbkdf2Sync(
        password,
        this.salt,
        210000,
        64,
        'sha512'
    );

    const storedHash = Buffer.from(this.hash, 'hex');

    return hash.length === storedHash.length &&
        crypto.timingSafeEqual(hash, storedHash);
};
// Generate a signed JSON Web Token for the authenticated user
userSchema.methods.generateJWT = function() {
    return jwt.sign(
        {
            _id: this._id,
            email: this.email,
            name: this.name
        },
        process.env.JWT_SECRET,
        {
            algorithm: 'HS256',
            expiresIn: '1h'
        }
    );
};
// Register and export the Mongoose user model
const User = mongoose.model('users', userSchema);

module.exports = User;