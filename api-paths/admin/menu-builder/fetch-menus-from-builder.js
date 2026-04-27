
module.exports = {
    get: (req, res) => {
      const { fetchMenusFromMenuBuilder } = require('../../../controllers/admin/menu/dynamicMenuBuilder');

      fetchMenusFromMenuBuilder
    }
  };
  