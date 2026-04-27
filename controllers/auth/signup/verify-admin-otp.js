const AdminDraft = require('../../../models/global/adminDraft.schema');
const { createTenantWithAdmin } = require('../../../services/tenantAdminService');

const verifyAdminOtp = async (req, res) => {
  try {
    const { email, otp } = req.body;

    if (!email || !otp) {
      return res.status(400).json({ error: 'Email and OTP are required' });
    }

    const draft = await AdminDraft.findOne({ email });
    console.log("draft = " , draft)
    if (!draft) {
      return res.status(404).json({ error: 'Draft not found or expired' });
    }

    const now = new Date();
    if (draft.otp !== otp || draft.otpExpiresAt < now) {
      return res.status(400).json({ error: 'Invalid or expired OTP' });
    }

    // ✅ Create tenant + admin
    const { success, tenantSlug, error } = await createTenantWithAdmin(draft);
    if (!success) {
      return res.status(500).json({ error });
    }

    // ✅ Remove draft
    await AdminDraft.deleteOne({ _id: draft._id });

    return res.status(201).json({
      success: true,
      message: 'Tenant and admin created successfully',
      tenantSlug,
    });
  } catch (err) {
    console.error('Error verifying admin OTP:', err);
    return res.status(500).json({ success: false, message: 'Internal Server Error' });
  }
};

module.exports = { verifyAdminOtp };



// const AdminDraft = require('../../../models/global/adminDraft.schema');
// const Tenant = require('../../../models/global/tenant/tenantSchema');
// const TenantEmailMap = require('../../../models/global/tenantEmailMap.schema'); // Ensure this exists
// const getTenantConnection = require('../../../config/tenantdb.connection-manager'); // Adjust if your path is different

// const nanoid10 = customAlphabet('0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz', 10);
// const adminSchema = require('../../models/admin/adminSchema');

// const verifyAdminOtp = async (req, res) => {
//   try {
//     const { email, otp } = req.body;

//     // 1️⃣ Validate input
//     if (!email || !otp) {
//       return res.status(400).json({ error: 'Email and OTP are required' });
//     }

//     // 2️⃣ Fetch draft
//     const draft = await AdminDraft.findOne({ email });
//     if (!draft) {
//       return res.status(404).json({ error: 'Draft not found or expired' });
//     }

//     // 3️⃣ Validate OTP
//     const now = new Date();
//     if (draft.otp !== otp || draft.otpExpiresAt < now) {
//       return res.status(400).json({ error: 'Invalid or expired OTP' });
//     }

//     const tenantId = nanoid10();
    
//     // 4️⃣ Create tenant
//     const newTenant = await Tenant.create({
//       tenantId,
//       tenantName: draft.companyName,
//       tenantSlug: draft.tenantSlug,
//       contactEmail: draft.email,
//       plan: 'free',
//     });

//     // 5️⃣ Create admin in tenant DB
//     const db = getTenantConnection(newTenant.dbName);
//     const AdminModel = db.model('Admin', adminSchema);

//     const tenantAdmin = new AdminModel({
//       name: draft.name,
//       email: draft.email,
//       password: draft.password,
//       role: 'admin',
//     });

//     await tenantAdmin.save();

//     // 6️⃣ Map email to tenant
//     await TenantEmailMap.create({
//       tenantId: newTenant.tenantId,
//       tenantSlug: newTenant.tenantSlug,
//       emails: [draft.email],
//     });

//     // 7️⃣ Clean up draft
//     await AdminDraft.deleteOne({ _id: draft._id });

//     // 8️⃣ Respond
//     return res.status(201).json({
//       success: true,
//       message: 'Tenant and admin created successfully',
//       tenantSlug: newTenant.tenantSlug,
//     });
//   } catch (err) {
//     console.error('Error verifying admin OTP:', err);
//     return res.status(500).json({ success: false, message: 'Internal Server Error' });
//   }
// };

// module.exports = {
//     verifyAdminOtp
// }