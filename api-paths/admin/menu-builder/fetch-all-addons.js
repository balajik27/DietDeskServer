module.exports = {
    get: (req, res) => {
      const { fetchAllAddons } = require('../../../controllers/admin/menu/addons');
  
      fetchAllAddons(req, res);
    }
  };
  