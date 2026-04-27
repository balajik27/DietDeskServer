module.exports = {
    get: (req, res) => {
      const { fetchDaySession } = require('../../../controllers/admin/menu/dailyFoods');
  
      fetchDaySession(req, res);
    }
  };
  