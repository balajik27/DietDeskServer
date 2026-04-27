const { Schema, Types } = require('mongoose');

const MenuBuilderSchema = new Schema({
  menuBuilderName: { type: String, required: true, trim: true, unique: true },
  publishStatus:   { type: String, required: true, enum: ['DRAFT','NOT_LIVE','LIVE'], default: 'DRAFT' }
});

const DynamicMenuBuilderSchema = new Schema({
  menuBuilderId:         { type: Types.ObjectId, ref: 'MenuBuilder',        required: true },
  diseaseCategoryId:     { type: Types.ObjectId, ref: 'DiseaseCategory',    required: true }, // was String
  diseaseSpecificationId:{ type: Types.ObjectId, ref: 'DiseaseSpecification', required: true }, // was String
  morning:   { type: [{ type: Schema.Types.ObjectId, ref: 'Food' }], default: [] },
  afternoon: { type: [{ type: Schema.Types.ObjectId, ref: 'Food' }], default: [] },
  evening:   { type: [{ type: Schema.Types.ObjectId, ref: 'Food' }], default: [] },
  night:     { type: [{ type: Schema.Types.ObjectId, ref: 'Food' }], default: [] }
});

module.exports = {
  MenuBuilderSchema,
  DynamicMenuBuilderSchema,
};
