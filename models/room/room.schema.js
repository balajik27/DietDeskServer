const { Schema } = require('mongoose');

const RoomSchema = new Schema({
  roomNo:           { type: String, required: true, unique: true, trim: true },
  isPatientOccupied:{ type: Boolean, default: false },
}, { timestamps: true });

module.exports = RoomSchema;
