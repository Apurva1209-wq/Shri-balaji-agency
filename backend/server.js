require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const Lead = require('./models/Lead');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Database Connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/shribalaji')
    .then(() => console.log('MongoDB connected'))
    .catch(err => console.error('MongoDB connection error:', err));

// Routes
app.post('/api/contact', async (req, res) => {
    try {
        const { name, phone, location, projectType } = req.body;

        if (!name || !phone || !location || !projectType) {
            return res.status(400).json({ error: 'All fields are required' });
        }

        const newLead = new Lead({
            name,
            phone,
            location,
            projectType
        });

        await newLead.save();

        res.status(201).json({ message: 'Lead successfully submitted!' });
    } catch (error) {
        console.error('Error saving lead:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
