const mongoose = require("mongoose");
const uniqueValidator = require("mongoose-unique-validator");
const slugify = require("slugify");
const validator = require("validator");
const { customAlphabet } = require('nanoid');

// Choose your alphabet; here we allow A–Z, a–z, 0–9
const alphabet = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
const nanoid10  = customAlphabet(alphabet, 10);

const tenantSchema = new mongoose.Schema(
  {

    tenantName: { type: String, required: true },
    tenantSlug: { type: String, required: true, unique: true, lowercase: true },
    contactEmail: {
      type: String,
      required: true,
      validate: {
        validator: (v) => validator.isEmail(v),
        message: (props) => `${props.value} is not a valid email!`,
      },
    },
    contactPhone: {
      type: String,
      match: [/^\+?[1-9]\d{1,14}$/, "Invalid E.164 phone number"],
    },
    dbName: {
      type: String,
      default: function () {
        const safeSlug = this.tenantSlug.replace(/[^a-z0-9\-]/g, "").slice(0, 40);
        const safeId = nanoid10().replace(/[^a-z0-9]/gi, "");
        return `tenant_${safeSlug}_${safeId}`;
      },
      unique: true,
    },
    plan: {
      type: String,
      enum: ["free", "standard", "enterprise"],
      default: "free",
      index: true,
    },
    isActive: { type: Boolean, default: true, index: true },
    lastActiveAt: { type: Date, default: Date.now },
  },
  {
    timestamps: true,
  }
);

// Plugins & indexes
tenantSchema.plugin(uniqueValidator, { message: "{PATH} must be unique." });
tenantSchema.index({ plan: 1, isActive: 1 });
tenantSchema.index({ lastActiveAt: 1 }, { expireAfterSeconds: 90 * 24 * 3600 });

tenantSchema.pre("save", async function (next) {
  try {
    // Check if tenantId is unique
    // if (this.isNew || this.isModified("tenantId")) {
    //   const existingTenantId = await this.constructor.findOne({ tenantId: this.tenantId });
    //   if (existingTenantId) {
    //     return next(new Error("Tenant ID must be unique"));
    //   }
    // }

    // Check if tenantSlug is unique
    if (this.isNew || this.isModified("tenantSlug")) {
      const existingSlug = await this.constructor.findOne({ tenantSlug: this.tenantSlug });
      if (existingSlug) {
        return next(new Error("Tenant slug must be unique"));
      }
    }

    next();
  } catch (err) {
    next(err);
  }
});


// Auto‑slugify
tenantSchema.pre("validate", async function (next) {
  if (this.isModified("tenantName")) {
    let base = slugify(this.tenantName, { lower: true, strict: true });
    let slug = base,
      i = 1;
    while (await this.constructor.exists({ tenantSlug: slug })) {
      slug = `${base}-${i++}`;
    }
    this.tenantSlug = slug;
  }
  next();
});

module.exports =
  mongoose.models.Tenant || mongoose.model("Tenant", tenantSchema);


// mongoose-unique-validator
// Turns MongoDB unique‑index errors into nice Mongoose validation 
// errors (e.g. “tenantId must be unique.”), improving your error handling and user feedback.

// slugify
// Converts arbitrary strings (like a tenant’s name) 
// into URL‑ and filesystem‑safe slugs (“Acme, Inc.” → “acme-inc”), and you can auto‑generate or clean up slugs consistently.

// validator
// A battle‑tested library for common string
//  validations (emails, URLs, phone numbers, etc.), so you can ensure fields like contactEmail are truly valid.


// nanoid
// Generates compact, cryptographically strong,
//  URL‑safe unique IDs of a custom length (e.g. 10 chars), which you’ll use for your tenantId without the bulk of a UUID.