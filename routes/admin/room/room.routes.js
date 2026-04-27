const express = require('express');
const { createRoom , fetchRooms, deleteRoom, editRoom } = require('../../../controllers/admin/room/roomController');
const router = express.Router();



router.get('/fetch-all-rooms', fetchRooms);
router.post('/create-room', createRoom);
router.put('/edit-room/:id', editRoom);
router.delete('/delete-room/:roomId', deleteRoom);



module.exports = router;

// router.delete('/delete-addon/:addonId', deleteAddon);