// models/refreshToken.js
const mongoose = require('mongoose');

const refreshTokenSchema = new mongoose.Schema({
  tokenId: {
    type: String,
    required: true,
    unique: true
  },
  adminId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'Admin'
  },
  expiresAt: {
    type: Date,
    required: true
  }
});

// automatically delete expired refresh tokens
// refreshTokenSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

module.exports =
  mongoose.models.RefreshToken ||
  mongoose.model('RefreshToken', refreshTokenSchema);
