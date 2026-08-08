const mongoose = require('mongoose');

const vocabSchema = new mongoose.Schema({
  english: {
    type: String,
    required: true
  },
  german: {
    type: String,
    required: true
  }
});

module.exports = mongoose.model('Vocab', vocabSchema);