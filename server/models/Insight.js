const mongoose = require('mongoose');

const InsightSchema = new mongoose.Schema({
  end_year: { type: Number, default: null }, // Changed to Number for sorting
  intensity: { type: Number, required: true },
  sector: { type: String, required: true },
  topic: { type: String, required: true },
  insight: { type: String, required: true },
  url: { type: String },
  region: { type: String, required: true },
  start_year: { type: String },
  impact: { type: String },
  added: { type: Date }, 
  published: { type: Date },
  country: { type: String, required: true },
  relevance: { type: Number, required: true },
  pestle: { type: String, required: true },
  source: { type: String, required: true },
  title: { type: String, required: true },
  likelihood: { type: Number, required: true }
});

module.exports = mongoose.model('Insight', InsightSchema);