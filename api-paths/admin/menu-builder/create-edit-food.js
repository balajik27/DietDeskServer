module.exports = {
    post: (req, res) => {
      const { createOrEditFood } = require('../../../controllers/admin/menu/foods');
  
      createOrEditFood(req, res);
    }
  };
  