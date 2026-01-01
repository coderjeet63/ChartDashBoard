const mongoose = require('mongoose');
const fs = require('fs');
const Insight = require('./models/Insight');
require('dotenv').config();

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/blackcoffer_db')
  .then(() => console.log('MongoDB Connected for Seeding'))
  .catch(err => console.log(err));

const seedData = async () => {
  try {
    // 1. Read the file
    let rawData = fs.readFileSync('jsondata.json', 'utf-8');

    // 2. Find start of JSON
    const jsonStartIndex = rawData.indexOf('[');
    if (jsonStartIndex === -1) {
      throw new Error("Could not find the start of JSON data (no '[' found).");
    }
    rawData = rawData.substring(jsonStartIndex);

    // 3. Sanitize (Remove bad characters)
    const sanitizedData = rawData.replace(/[\u0000-\u001F]+/g, " ");
    const data = JSON.parse(sanitizedData);

    // 4. Clean Data Logic (The Important Part!)
    // We assume "Unknown" if a required text field is missing
    const cleanData = data.map(item => ({
      end_year: item.end_year === "" ? null : parseInt(item.end_year),
      intensity: item.intensity === "" ? 0 : parseInt(item.intensity),
      
      // FIX: Provide defaults for required string fields
      sector: item.sector || "Unknown",
      topic: item.topic || "Unknown",
      insight: item.insight || "No Insight",
      url: item.url || "",
      region: item.region || "Unknown",
      
      start_year: item.start_year || "",
      impact: item.impact || "",
      added: item.added ? new Date(item.added) : null,
      published: item.published ? new Date(item.published) : null,
      
      // FIX: Provide defaults for required string fields
      country: item.country || "Unknown",
      relevance: item.relevance === "" ? 0 : parseInt(item.relevance),
      pestle: item.pestle || "Unknown",
      source: item.source || "Unknown",
      title: item.title || "No Title",
      likelihood: item.likelihood === "" ? 0 : parseInt(item.likelihood)
    }));

    // 5. Insert into DB
    await Insight.deleteMany({});
    await Insight.insertMany(cleanData);
    
    console.log('Data Seeded Successfully!');
    process.exit();
  } catch (error) {
    console.error("Error Seeding Data:", error.message);
    process.exit(1);
  }
};

seedData();