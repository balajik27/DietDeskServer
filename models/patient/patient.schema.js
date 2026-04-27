const { Schema, Types } = require('mongoose');

const PatientSchema = new Schema({
  patientCode: { type: String, required: true, unique: true, trim: true },
  patientName: { type: String, required: true, trim: true },
  patientEmail:{ type: String, required: true, trim: true },
  patientMobileNo: { type: String, required: true, trim: true },

  diseaseCategoryId:     { type: Types.ObjectId, ref: 'DiseaseCategory', required: true },
  diseaseSpecificationId:{ type: Types.ObjectId, ref: 'DiseaseSpecification', required: true },
  roomId:                { type: Types.ObjectId, ref: 'Room', required: true },
  menuBuilderId:         { type: Types.ObjectId, ref: 'MenuBuilder' },
}, { timestamps: true });

module.exports = PatientSchema;
