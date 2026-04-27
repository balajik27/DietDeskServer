// models/global/tenantEmailMapSchema.js
const mongoose = require('mongoose');

const tenantEmailMapSchema = new mongoose.Schema({
  tenantId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    unique: true,
    ref: 'Tenant'
  },
  tenantSlug: {
    type: String,
    required: true,
    unique: true
  },
  emails: {
    type: [String],
    default: [],
    lowercase: true
  }
});

module.exports = mongoose.model('TenantEmailMap', tenantEmailMapSchema);
