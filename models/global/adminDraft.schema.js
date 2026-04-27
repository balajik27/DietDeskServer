// models/global/adminDraftSchema.js
const mongoose = require('mongoose');

const adminDraftSchema = new mongoose.Schema({
  name: String,
  email: {
    type: String,
    required: true,
    lowercase: true,
    unique: true, // Optional if you plan to delete/edit existing drafts manually
    index: true,
  },
  password: String, // Hashed
  companyName: String,
  address: String,
  tenantSlug: String,
  otp: String,
  otpExpiresAt: Date,

  countryCode: {
    type: String,
    required: true,
    trim: true,
  },
  phoneNumber: {
    type: String,
    required: true,
    trim: true,
  },
  
  createdAt: {
    type: Date,
    default: Date.now,
    expires: 600 // 600 seconds = 10 minutes (MongoDB TTL index)
  }
});

adminDraftSchema.pre("validate", async function (next) {
  if (this.isModified("companyName")) {
    let base = slugify(this.companyName, { lower: true, strict: true });
    let slug = base,
      i = 1;
    while (await this.constructor.exists({ tenantSlug: slug })) {
      slug = `${base}-${i++}`;
    }
    this.tenantSlug = slug;
  }
  next();
});


module.exports = mongoose.models.AdminDraft || mongoose.model('AdminDraft', adminDraftSchema);
