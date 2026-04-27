const mongoose     = require('mongoose');
const slugify      = require('slugify');
const { customAlphabet } = require('nanoid');
const Tenant       = require('../../models/global/tenant/tenantSchema');            // your master Tenant model
const adminSchema  = require('../../models/admin/adminSchema');       // the schema above
const { getTenantConnection } = require('../../config/tenantdb.connection-manager');

const nanoid10 = customAlphabet(
  '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz',
  10
);

async function createTenantWithAdmin({
  tenantName,
  contactEmail,
  contactPhone,
  plan = 'free',
  adminEmail,
  adminPassword
}) {
  // ——— 1) Generate a unique slug ———
  let base = slugify(tenantName, { lower: true, strict: true });
  let slug = base;
  let counter = 1;
  while (await Tenant.exists({ tenantSlug: slug })) {
    slug = `${base}-${counter++}`;
  }

  // ——— 2) Create the master Tenant record ———
  const tenantId = nanoid10();
  let tenant;
  try {
    tenant = await Tenant.create({
      tenantId,
      tenantName,
      tenantSlug: slug,
      contactEmail,
      contactPhone,
      plan
    });
  } catch (err) {
    // E.g. duplicate‑key on tenantSlug/tenantId
    throw new Error(`Failed to create tenant: ${err.message}`);
  }

  // ——— 3) Spin up the tenant DB & Admin model ———
  const conn = getTenantConnection(tenant.dbName);
  await new Promise((resolve, reject) => {
    db.once('open',  resolve);
    db.once('error', reject);
  });
  const Admin = conn.model('Admin', adminSchema);

  // ——— 4) Create the initial Admin user ———
  let admin;
  try {
    admin = await Admin.create({
      email: adminEmail,
      password: adminPassword
    });
  } catch (err) {
    // Roll back the Master Tenant record (and drop the tenant DB)
    await Tenant.deleteOne({ _id: tenant._id });
    await conn.dropDatabase();
    throw new Error(`Tenant created but admin creation failed: ${err.message}`);
  }

  return { tenant, admin };
}

module.exports = { createTenantWithAdmin };
