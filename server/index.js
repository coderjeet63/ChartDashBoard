const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Insight = require('./models/Insight');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// Connect
mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/blackcoffer_db')
  .then(() => console.log('MongoDB Connected'));

// API Endpoint with ALL Filters
app.get('/api/insights', async (req, res) => {
  try {
    const { end_year, topic, sector, region, pestle, source, swot, country, city } = req.query;
    let query = {};

    if (end_year) query.end_year = parseInt(end_year);
    if (topic) query.topic = topic;
    if (sector) query.sector = sector;
    if (region) query.region = region;
    if (pestle) query.pestle = pestle;
    if (source) query.source = source;
    if (swot) query.swot = swot;
    if (country) query.country = country;
    if (city) query.city = city;

    const data = await Insight.find(query).limit(500); // Increased limit for better visuals
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));