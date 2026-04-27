module.exports = {
    get: (req, res) => {
      const { giveDataCount } = require('../../../controllers/admin/dashboard');
  
      giveDataCount(req, res);
    }
  };
  