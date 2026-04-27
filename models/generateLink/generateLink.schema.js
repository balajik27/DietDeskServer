const { Schema, Types, default: mongoose } = require("mongoose");

const linkSchema = new Schema({
  roomId:      { type: Types.ObjectId, ref: 'Room',    required: true },
  patientId:   { type: Types.ObjectId, ref: 'Patient', required: true },
  session:     { type: String, trim: true },
  isSubmitted: { type: Boolean, default: false },
  submittedAt: { type: Date,    default: Date.now },
  expiryTime:  { type: Date,    required: false }
}, {
  timestamps: { createdAt: 'createdOn', updatedAt: false }
});

// linkSchema.index({ expiryTime: 1 }, { expireAfterSeconds: 0 });

module.exports = linkSchema;
