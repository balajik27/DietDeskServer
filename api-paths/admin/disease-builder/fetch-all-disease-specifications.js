module.exports = {
    get: (req, res) => {
      const { fetchAllDiseaseSpecifications } = require('../../../controllers/admin/disease');
  
      fetchAllDiseaseSpecifications(req, res);
    }
  };
  