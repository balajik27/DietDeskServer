module.exports = {
    delete: (req, res) => {
      const { deletePatient } = require('../../../controllers/admin/patient/patient');
  
      deletePatient(req, res);
    }
  };
  