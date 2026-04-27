module.exports = {
    get: (req, res) => {
      const { fetchFilteredFoods } = require('../../../controllers/admin/menu/foodMenuBuilder');
  
      fetchFilteredFoods(req, res);
    }
  };
  