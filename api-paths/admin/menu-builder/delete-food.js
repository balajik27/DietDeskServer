module.exports = {
    delete: (req, res) => {
      const { deleteFood } = require('../../../controllers/admin/menu/foods');
  
      deleteFood(req, res);
    }
  };
  