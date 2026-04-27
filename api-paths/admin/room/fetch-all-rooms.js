module.exports = {
    get: (req, res) => {
      const { fetchRooms } = require('../../../controllers/admin/room/roomController');
  
      fetchRooms(req, res);
    }
  };
  