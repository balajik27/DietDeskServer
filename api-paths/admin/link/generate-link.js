module.exports = {
    post: (req, res) => {
      const { generateLink } = require('../../../controllers/admin/generateLink/generateLink');
  
      generateLink(req, res);
    }
  };
  