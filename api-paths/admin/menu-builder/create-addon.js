module.exports = {
    post: (req, res) => {
      const { createAddon } = require('../../../controllers/admin/menu/addons');
  
      createAddon(req, res);
    }
  };
  