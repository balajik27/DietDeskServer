module.exports = {
    post: (req, res) => {
      const { createRoom } = require('../../../controllers/admin/room/roomController');
  
      createRoom(req, res);
    }
  };
  