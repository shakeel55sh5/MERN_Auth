const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    userType: {
        type: String,
        enum: ['guest', 'authenticated', 'admin'],
        default: 'authenticated'
    }
})
const user = mongoose.model('User', userSchema);

module.exports = user;