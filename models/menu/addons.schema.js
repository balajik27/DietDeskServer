const { Schema } = require('mongoose');

const AddonSchema = new Schema({
  addonName:   { type: String, required: true, trim: true, unique: true },
  description: { type: String, trim: true },
  price:       { type: Number }
});

module.exports = AddonSchema;
