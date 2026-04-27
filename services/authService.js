// services/authService.js
const jwt       = require('jsonwebtoken');
const { nanoid } = require('nanoid');
const RefreshToken = require('../models/auth/refreshToken');

const ACCESS_EXPIRES_IN = process.env.ACCESS_EXPIRES_IN || '15m';
const REFRESH_EXPIRES_IN = process.env.REFRESH_EXPIRES_IN || '7d';

function generateAccessToken(payload) {
  // console.log("process.env.ACCESS_TOKEN_SECRET = " , process.env.ACCESS_TOKEN_SECRET)
  return jwt.sign(payload, process.env.ACCESS_TOKEN_SECRET, {
    expiresIn: ACCESS_EXPIRES_IN
  });
}

async function generateRefreshToken(adminId) {
  const tokenId = nanoid(16);
  const expiresAt = new Date(
    Date.now() + 7 * 24 * 60 * 60 * 1000
  ); // 7 days

  await RefreshToken.create({ tokenId, adminId, expiresAt });

  // console.log("process.env.REFRESH_TOKEN_SECRET = " , process.env.REFRESH_TOKEN_SECRET)
  // console.log("REFRESH_EXPIRES_IN = " , process.env.REFRESH_EXPIRES_IN)
  return jwt.sign({ tokenId }, process.env.REFRESH_TOKEN_SECRET, {
    expiresIn: REFRESH_EXPIRES_IN
  });
}

function verifyAccessToken(token) {
  return jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);
}

async function verifyRefreshToken(token) {
  const { tokenId } = jwt.verify(token, process.env.REFRESH_TOKEN_SECRET);
  const doc = await RefreshToken.findOne({ tokenId });
  if (!doc) throw new Error('Refresh token revoked');
  return doc;
}

async function revokeRefreshToken(tokenId) {
  await RefreshToken.deleteOne({ tokenId });
}

module.exports = {
  generateAccessToken,
  generateRefreshToken,
  verifyAccessToken,
  verifyRefreshToken,
  revokeRefreshToken
};
