module.exports = {
    get: (req, res) => {
      const { fetchAllPatients } = require('../../../controllers/admin/patient/patient');
  
      fetchAllPatients(req, res);
    }
  };
  