const bcrypt = require('bcrypt');
const mongoose = require('mongoose');
const AdminDraft = require('../../../models/global/adminDraft.schema');
const sendEmailOtp = require('../../../services/sendEmail');
const { generateUniqueSlug } = require('../../../utils/generateUniqueSlug');

const createDraftAdmin = async (req, res) => {
  const session = await mongoose.startSession();
  try {
    const { name, email, password, companyName, countryCode, phoneNumber, address } = req.body;
    if (!email || !password || !companyName || !countryCode || !phoneNumber || !address) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const otpExpiresAt = new Date(Date.now() + 20 * 60 * 1000); // 20 mins
    const tenantSlug = await generateUniqueSlug(companyName);

    let draftDoc;

    await session.withTransaction(async () => {
      draftDoc = await AdminDraft.findOneAndUpdate(
        { email },
        {
          name,
          email,
          password: hashedPassword,
          companyName,
          address,
          tenantSlug,
          otp,
          otpExpiresAt,
          countryCode,
          phoneNumber,
        },
        {
          upsert: true,
          new: true,
          setDefaultsOnInsert: true,
          runValidators: true,
          session,
        }
      );
    });

    // Transaction committed successfully — now do the side effect
    try {
      await sendEmailOtp(email, otp);
    } catch (e) {
      // Compensating action: remove the draft since email failed
      await AdminDraft.deleteOne({ email });
      throw e;
    }

    return res.status(201).json({ message: 'OTP sent to email', tenantSlug, email });
  } catch (err) {
    console.error('createDraftAdmin failed:', err);
    return res.status(500).json({ error: 'Failed to create draft or send OTP. Please try again.' });
  } finally {
    session.endSession();
  }
};

// _mahalakshmi-superspecialist

module.exports = { createDraftAdmin };



// const bcrypt = require('bcrypt');
// const AdminDraft = require('../../../models/global/adminDraft.schema');
// const generateUniqueSlug = require('../../../utils/generateUniqueSlug');
// const sendEmailOtp = require('../../../services/sendEmail');

// const createDraftAdmin = async (req, res) => {
//   try {
//     const { name, email, password, companyName, countryCode, phoneNumber } = req.body;

//     if (!email || !password || !companyName || !countryCode || !phoneNumber) {
//       return res.status(400).json({ error: 'All fields are required' });
//     }

//     const hashedPassword = await bcrypt.hash(password, 10);
//     const otp = Math.floor(100000 + Math.random() * 900000).toString(); // 6-digit OTP
//     const otpExpiresAt = new Date(Date.now() + 20 * 60 * 1000); // 7 mins
//     const tenantSlug = await generateUniqueSlug(companyName); // Always generate new slug

   

//     // Upsert: Overwrite if exists, else create new
//     await AdminDraft.findOneAndUpdate(
//       { email },
//       {
//         name,
//         email,
//         password: hashedPassword,
//         companyName,
//         tenantSlug,
//         otp,
//         otpExpiresAt,
//         countryCode,
//         phoneNumber,
//       },
//       { upsert: true, new: true, setDefaultsOnInsert: true }
//     );

//     console.log("otp = " , otp)

//      // Try to send OTP first
//      try {
//       await sendEmailOtp(email, otp);
//     } catch (err) {
//       return res.status(500).json({ error: 'Failed to send OTP email. Please try again.' });
//     }
    
//     res.status(201).json({ message: 'OTP sent to email', tenantSlug, email });
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };

// module.exports = {
//   createDraftAdmin,
// };
