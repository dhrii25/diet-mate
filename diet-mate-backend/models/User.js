const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

// --- 1. Define the Schema Structure ---
const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'A name is required.'],
        trim: true,
    },
    email: {
        type: String,
        required: [true, 'Email is required for signup.'],
        unique: true, // Prevents duplicate email signups
        trim: true,
        lowercase: true,
    },
    password: {
        type: String,
        required: [true, 'Password is required.'],
        minlength: 6,
        select: false, // Prevents sending the hash back on general queries
    },
    // You can uncomment and expand these fields as you build out your app:
    // goal: { type: String, enum: ['lose', 'maintain', 'gain'], default: 'maintain' },
    // activityLevel: { type: String, required: false },

}, { timestamps: true });

// --------------------------------------------------------------------------

// --- 2. Security Middleware (Pre-save Hook) ---
// This async hook handles the password hashing.
// Mongoose waits for the returned promise to resolve, so we omit the 'next' callback.
userSchema.pre('save', async function () {

    // Check if the password field was modified or is new.
    if (!this.isModified('password')) {
        return; // Return immediately to proceed with save if no hashing is needed
    }

    try {
        // Generate salt (the randomness) and hash the password
        const salt = await bcrypt.genSalt(10);
        this.password = await bcrypt.hash(this.password, salt);

        // No 'next()' call needed in this modern async syntax.

    } catch (err) {
        // Throwing an error will automatically stop the save process and return a 500 error.
        throw new Error("Password hashing failed during save: " + err.message);
    }
});

// --------------------------------------------------------------------------

// --- 3. Custom Instance Method ---
// Used in the login process to verify the user's provided password.
userSchema.methods.comparePassword = async function (candidatePassword) {
    // Note: Since 'password' has select: false, ensure you select it 
    // explicitly in your login query: .select('+password')
    return await bcrypt.compare(candidatePassword, this.password);
};

// --------------------------------------------------------------------------

module.exports = mongoose.model('User', userSchema);