module.exports = {
    get: (req, res) => {
      const { getPatientFoods } = require('../../../controllers/admin/patientFood/patientFoodController');
  
      getPatientFoods(req, res);
    }
  };
  