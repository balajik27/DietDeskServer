const TenantEmailMap = require('../../../models/global/tenantEmailMap.schema');
const Tenant          = require('../../../models/global/tenant/tenantSchema');

const getAvailableTenantsForEmail = async (req, res) => {
  const { email } = req.query;

  if (!email || !email.includes('@')) {
    return res
      .status(200)
      .json({ companies: [], message: 'Invalid email format' });
  }

  try {
    // 1. Find all mapping docs for this email, and populate the Tenant's name & slug
    const maps = await TenantEmailMap
      .find({ emails: email.toLowerCase() })
      .populate('tenantId', 'tenantName tenantSlug');

    if (!maps.length) {
      return res.status(200).json({ companies: [] });
    }

    // 2. Shape the response array
    const companies = maps.map(m => ({
      tenantId:   m.tenantId._id,
      tenantName: m.tenantId.tenantName,
      tenantSlug: m.tenantId.tenantSlug
    }));

    return res.status(200).json({ companies });
  } catch (err) {
    console.error('Error in getAvailableTenantsForEmail:', err);
    return res.status(200).json({ companies: [] });
  }
};

module.exports = { getAvailableTenantsForEmail };


// const TenantEmailMap = require('../../../models/global/tenantEmailMap.schema');

// const Tenant = require('../../../models/global/tenant/tenantSchema');

// const getAvailableTenantsForEmail = async (req, res) => {
//   const { email } = req.query;

//   if (!email || !email.includes('@')) {
//     return res.status(200).json({ companies : [] , message : "Invalid Email format" });
//   }

//   try {
//     const tenantMaps = await TenantEmailMap
//                         .find({ emails: email.toLowerCase() })
//                         .populate('tenantId', 'tenantName');

//     if (!tenantMaps.length) {
//       return res.status(200).json({ companies : [] });
//     }

//     const tenantIds = tenantMaps.map(t => t.tenantId);
//     const tenants = await Tenant.find({ _id : { $in: tenantIds } });

//     const tenantList = tenantMaps.map(map => {
//       const tenant = tenants.find(t => t._id === map.tenantId);
//       return {
//         tenantId: map.tenantId,
//         tenantName: map.tenantId.tenantName,
//         tenantSlug: map.tenantSlug
//       };
//     });

//     return res.status(200).json({ companies: tenantList });
//   } catch (err) {
//     console.error(err);
//     return res.status(200).json({ companies : [] });
//   }
// };

// module.exports = {
//   getAvailableTenantsForEmail
// }
