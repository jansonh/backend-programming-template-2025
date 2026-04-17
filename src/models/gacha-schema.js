const mongoose = require('mongoose');

const GachaSchema = new mongoose.Schema({
  user_id: {
    type: String,
    required: true,
  },
  prize: {
    type: String,
    default: null,
  },
  created_at: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Gacha', GachaSchema);
