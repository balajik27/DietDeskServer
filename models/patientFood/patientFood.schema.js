const mongoose = require("mongoose");
const { Schema, Types } = mongoose;

const PatientFoodSchema = new Schema({
  patientFoods: {
    type: [{ type: Types.ObjectId, ref: "Food", required: true }],
    default: [],
  },
  patientId: {
    type: Types.ObjectId,
    ref: "Patient",
    required: true,
  },
  linkId: {
    type: Types.ObjectId,
    ref: "Link",
    required: true,
  },
  roomId: {
    type: Types.ObjectId,
    ref: 'Room',
    required: true
  },
  // newly added fields:
  isDelivered: {
    type: Boolean,
    default: false
  },
  isCancelled : {
    type: Boolean,
    default: false
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = PatientFoodSchema;
