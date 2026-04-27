const express = require('express');
// const router = express.Router();
const authMiddleware = require('../middleware/auth.middleware');
const tenantMiddleware = require('../middleware/tenantdb.middleware');
// const router = express.Router({ mergeParams: true });
const router = express.Router();
// Instead of router.use('/admin', require('./admin/admin.routes'));
// do this:

const publicAuthRoutes = require('./auth/publicAuth.routes');
router.use('/public-api', [publicAuthRoutes]);


const authRoutes = require('./auth/auth.routes');
router.use('/auth', authRoutes);

const adminRoutes = require('./admin/admin.routes');
router.use('/admin', authMiddleware, tenantMiddleware ,adminRoutes);

const userRoutes = require('./user/user.routes');
router.use('/user', tenantMiddleware ,userRoutes);

module.exports = router;
