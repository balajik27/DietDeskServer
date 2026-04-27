const { customAlphabet } = require('nanoid');
const { buildDbName, normalizeSlug } = require('../utils/generateUniqueSlug');
const Tenant = require('../models/global/tenant/tenantSchema');
const TenantEmailMap = require('../models/global/tenantEmailMap.schema');
const { getTenantConnection } = require('../config/tenantdb.connection-manager');
const adminSchema = require('../models/admin/adminSchema');

const nanoid10 = customAlphabet('0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz', 10);

const createTenantWithAdmin = async (draft) => {
  let tenantDoc = null;
  let tenantConn = null;
  let emailMapCreated = false;

  try {
    const tenantSlug = normalizeSlug(draft.tenantSlug || draft.companyName);
    const tenantId = nanoid10();
    const dbName = buildDbName(tenantSlug, tenantId); // <= 38 bytes guaranteed

    // 1) Create Tenant doc (global DB)
    tenantDoc = await Tenant.create({
      dbName,
      tenantName: draft.companyName,
      tenantSlug,                // use the normalized slug you just built
      contactEmail: draft.email,
      plan: 'free',
    });

    // 2) Connect to tenant DB (creates DB lazily on first write)
    tenantConn = await getTenantConnection(tenantDoc.dbName);
    const AdminModel = tenantConn.model('Admin', adminSchema);

    // 3) Create admin in tenant DB (first write actually creates the DB)
    const tenantAdmin = new AdminModel({
      name: draft.name,
      email: draft.email,
      password: draft.password,
      companyName: draft.companyName,
      address: draft.address,
      role: 'admin',
      countryCode: draft.countryCode,
      phoneNumber: draft.phoneNumber,
    });
    await tenantAdmin.save();

    // 4) Map email to tenant (global DB)
    await TenantEmailMap.create({
      tenantId: tenantDoc._id,
      tenantSlug: tenantDoc.tenantSlug,
      emails: [draft.email],
    });
    emailMapCreated = true;

    return { success: true, tenantSlug: tenantDoc.tenantSlug, dbName: tenantDoc.dbName };
  } catch (err) {
    // --- COMPENSATING CLEANUP ---
    try {
      // Drop tenant DB if a connection was opened (removes all collections)
      if (tenantConn) {
        await tenantConn.dropDatabase().catch(() => {});
        await tenantConn.close().catch(() => {});
      }
      // Remove TenantEmailMap if created
      if (emailMapCreated && tenantDoc?._id) {
        await TenantEmailMap.deleteOne({ tenantId: tenantDoc._id }).catch(() => {});
      }
      // Remove Tenant doc if created
      if (tenantDoc?._id) {
        await Tenant.deleteOne({ _id: tenantDoc._id }).catch(() => {});
      }
    } catch (cleanupErr) {
      console.error('Cleanup failed after tenant creation error:', cleanupErr);
    }

    console.error('Failed to create tenant and admin:', err);
    return { success: false, error: err.message || 'Failed to create tenant and admin' };
  }
};

module.exports = { createTenantWithAdmin };



// const { customAlphabet } = require('nanoid');
// const Tenant = require('../models/global/tenant/tenantSchema');
// const TenantEmailMap = require('../models/global/tenantEmailMap.schema');
// const { getTenantConnection } = require('../config/tenantdb.connection-manager');
// const adminSchema = require('../models/admin/adminSchema');
// const { default: slugify } = require('slugify');
// const { buildDbName, normalizeSlug } = require('../utils/generateUniqueSlug');

// const nanoid10 = customAlphabet('0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz', 10);

// const createTenantWithAdmin = async (draft) => {
//   try {
//     //todo: create unique slug name
    
//     const tenantSlug = normalizeSlug(draft.tenantSlug || draft.companyName);
//     const tenantId = nanoid10(); // randomness
//     const dbName = buildDbName(tenantSlug, tenantId); // ALWAYS <= 38 bytes

//     // 🔹 Step 1: Create tenant
//     const newTenant = await Tenant.create({
//       dbName,
//       tenantName: draft.companyName,
//       tenantSlug: draft.tenantSlug,
//       contactEmail: draft.email,
//       plan: 'free',
//     });

//     // 🔹 Step 2: Connect to tenant DB and create admin
//     const db = await getTenantConnection(newTenant.dbName);
//     const AdminModel = db.model('Admin', adminSchema);

//     const tenantAdmin = new AdminModel({
//       name: draft.name,
//       email: draft.email,
//       password: draft.password,
//       companyName : draft.companyName,
//       role: 'admin',
//       countryCode: draft.countryCode,
//       phoneNumber: draft.phoneNumber,
//     });
    
//     await tenantAdmin.save();

//     console.log("newTenant = " , newTenant)

//     // 🔹 Step 3: Map email to tenant
//     await TenantEmailMap.create({
//       tenantId: newTenant._id,
//       tenantSlug: newTenant.tenantSlug,
//       emails: [draft.email],
//     });

//     return { success: true, tenantSlug: newTenant.tenantSlug };
//   } catch (err) {
//     console.error('Failed to create tenant and admin:', err);
//     return { success: false, error: 'Failed to create tenant and admin' };
//   }
// };

// module.exports = { createTenantWithAdmin };






// // routes/tenant.js
// const {
//   createTenantWithAdmin,
// } = require("../controllers/tenant/tenantController");

// const createAdmin = async (req, res) => {
//   const {
//     tenantName,
//     contactEmail,
//     contactPhone,
//     plan,
//     adminName,
//     adminEmail,
//     adminPassword,
//   } = req.body;

//   try {
//     const { tenant, admin } = await createTenantWithAdmin({
//       tenantName,
//       contactEmail,
//       contactPhone,
//       plan,
//       adminName,
//       adminEmail,
//       adminPassword,
//     });

//     res.status(201).json({
//       tenant: {
//         id: tenant.tenantId,
//         name: tenant.tenantName,
//         slug: tenant.tenantSlug,
//         contact: tenant.contactEmail,
//         plan: tenant.plan,
//       },
//       admin: {
//         id: admin._id,
//         name: admin.name,
//         email: admin.email,
//       },
//     });
//   } catch (err) {
//     next(err);
//   }
// };

// module.exports = {
//   createAdmin,
// };
