const express = require('express');
const router = express.Router();


const { fetchMe,
    logout,
    login,
    refreshToken, } = require('../../controllers/auth/login/login');
const authMiddleware = require('../../middleware/auth.middleware');
const tenantMiddleware = require('../../middleware/tenantdb.middleware');


//
// PROTECTED (must send Bearer <accessToken>):
//
router.post('/login/:tenantSlug', tenantMiddleware, login);
router.post('/refresh/:tenantSlug', tenantMiddleware, refreshToken);
router.get( '/me', authMiddleware, tenantMiddleware , fetchMe);
router.post('/logout/:tenantSlug', authMiddleware, tenantMiddleware, logout);

module.exports = router;
