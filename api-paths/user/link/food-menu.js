module.exports = {
    get: (req, res) => {
      const { fetchPatientFoodMenu } = require('../../../controllers/user/userMenuForm/index');
  
      fetchPatientFoodMenu(req, res);
    }
  };
  