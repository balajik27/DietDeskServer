module.exports = {
    post: (req, res) => {
      const { createPatientFood } = require('../../../controllers/admin/patientFood/patientFoodController');
  
      createPatientFood(req, res);
    }
  };
  