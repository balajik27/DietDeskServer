module.exports = {
    post: (req, res) => {
      const { createPatient } = require('../../../controllers/admin/patient/patient');
  
      createPatient(req, res);
    }
  };
  