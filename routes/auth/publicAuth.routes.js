const express = require('express');
const router = express.Router();


const { getAvailableTenantsForEmail } = require('../../controllers/auth/login/get-available-tenants');
const { login, 
    refreshToken } = require('../../controllers/auth/login/login');
const { createDraftAdmin } = require('../../controllers/auth/signup/admin-draft-signup');
const { verifyAdminOtp } = require('../../controllers/auth/signup/verify-admin-otp');
const tenantMiddleware = require('../../middleware/tenantdb.middleware');

//
// PUBLIC (no JWT needed):
//
// router.post('/auth/refresh', refreshToken);
router.post('/auth/signup', createDraftAdmin);
router.post('/auth/verify-otp', verifyAdminOtp);
router.get('/auth/get-available-tenants', getAvailableTenantsForEmail);

module.exports = router;

