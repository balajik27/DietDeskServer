module.exports = {
    get: (req, res) => {
      const { fetchFoods } = require('../../../controllers/admin/menu/foods');
  
      fetchFoods(req, res);
    }
  };
  