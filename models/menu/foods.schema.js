const { Schema } = require('mongoose');

const FileSchema = new Schema({
  fileName:      { type: String, required: true },
  originalName:  { type: String, required: true },
  mimeType:      { type: String, required: true },
  size:          { type: String, required: true },
});

const FoodSchema = new Schema({
  foodName:        { type: String, required: true },
  nutritionalInfo: { type: String, default: '' },
  image:           { type: FileSchema, default: null },
  foodType:        { type: String, required: true }, // Veg / Non-veg / Vegan (your choice)
  foodState:       { type: String, default: '' },    // Solid / Semi Solid / Liquid
  nutrients: {
    type: [{ label: { type: String, required: true }, value: { type: String, required: true } }],
    default: []
  },
  price:  { type: String, default: '' },
  addons: { type: [{ type: Schema.Types.ObjectId, ref: 'Addon' }], default: [] } // fixed type + ref
});

module.exports = FoodSchema;
