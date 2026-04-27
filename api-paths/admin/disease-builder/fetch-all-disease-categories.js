module.exports = {
    get: (req, res) => {
      const { fetchAllDiseaseCategories } = require('../../../controllers/admin/disease');
  
      fetchAllDiseaseCategories(req, res);
    }
  };
  