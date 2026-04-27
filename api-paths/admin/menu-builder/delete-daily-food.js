module.exports = {
    delete: (req, res) => {
      const { deleteDailyFood } = require('../../../controllers/admin/menu/dailyFoods');
  
      deleteDailyFood(req, res);
    }
  };
  