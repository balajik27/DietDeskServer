module.exports = {
    post: (req, res) => {
      const { createDiseaseSpecification } = require('../../../controllers/admin/disease');
  
      createDiseaseSpecification(req, res);
    }
  };
  