module.exports = {
    get: (req, res) => {
      const { fetchAllDynamicMenuBuilder } = require('../../../controllers/admin/menu/dynamicMenuBuilder');
  
      fetchAllDynamicMenuBuilder(req, res);
    }
  };
  