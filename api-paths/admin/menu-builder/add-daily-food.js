module.exports = {
    post: (req, res) => {
      const { addDailyFood } = require('../../../controllers/admin/menu/dailyFoods');
  
      addDailyFood(req, res);
    }
  };
  