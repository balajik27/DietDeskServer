const express = require('express');
const router = express.Router();

const foodMenuLink = require('./link/link.routes')

router.use('/link', foodMenuLink);

module.exports = router;
