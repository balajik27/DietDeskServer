// models/disease/disease.schemas.js  (you can keep your filename, just export schemas)
const { Schema, Types } = require('mongoose');

const DiseaseCategorySchema = new Schema({
  diseaseCategoryName: { type: String, required: true, trim: true, unique: true },
});

const DiseaseSpecificationSchema = new Schema({
  diseaseCategoryId: { type: Types.ObjectId, ref: 'DiseaseCategory', required: true },
  diseaseSpecification: { type: String, required: true, trim: true },
  description: { type: String, trim: true },
});

// NOTE: no mongoose.model(...) here
module.exports = {
  DiseaseCategorySchema,
  DiseaseSpecificationSchema,
};
