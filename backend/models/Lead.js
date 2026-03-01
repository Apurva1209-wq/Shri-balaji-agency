const mongoose = require('mongoose');

const LeadSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    phone: {
        type: String,
        required: true,
    },
    location: {
        type: String,
        required: true,
    },
    projectType: {
        type: String,
        required: true,
        enum: ['Polyhouse', 'Net House', 'Hi-Tech Structure', 'Vegetable Nursery', 'Hydroponics', 'Vertical Farming', 'Other']
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

module.exports = mongoose.model('Lead', LeadSchema);
