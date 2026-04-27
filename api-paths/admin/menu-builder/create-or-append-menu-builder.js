
module.exports = {
    post: (req, res) => {
      const { createMenuForDisease } = require('../../../controllers/admin/menu/dynamicMenuBuilder');

      createMenuForDisease
    }
  };
  