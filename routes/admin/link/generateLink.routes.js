const express = require('express');
const { generateLink, fetchPatientRooms } = require('../../../controllers/admin/generateLink/generateLink');
const { fetchLinkHistory } = require('../../../controllers/admin/generateLink/linkHistory');
const router = express.Router();

router.post('/generate-link', generateLink)
router.get('/fetch-link-history/:roomId', fetchLinkHistory)


router.get('/fetch-patient-rooms', fetchPatientRooms);


module.exports = router;