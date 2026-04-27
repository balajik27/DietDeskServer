const express = require('express');
const { fetchPatientFoodMenu } = require('../../../controllers/user/userMenuForm');
const router = express.Router();

router.post('/food-menu/:linkId', fetchPatientFoodMenu);


module.exports = router;