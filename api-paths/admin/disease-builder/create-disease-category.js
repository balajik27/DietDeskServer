module.exports = {
    post: (req, res) => {
      const { createDiseaseCategory } = require('../../../controllers/admin/disease');
  
      createDiseaseCategory(req, res);
    }
  };
  