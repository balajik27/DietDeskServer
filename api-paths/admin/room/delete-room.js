module.exports = {
    delete: (req, res) => {
      const { deleteRoom } = require('../../../controllers/admin/room/roomController');
  
      deleteRoom(req, res);
    }
  };
  