
const fetchDaySession = async (req, res) => {
    try {
        const { day } = req.params

        console.log(" day = ", day)

        const DailyFood = req.models?.DailyFood;
        if (!DailyFood) {
          return res.status(500).json({ message: 'DailyFood model not available' });
        }
        let dailyFoodData = []
        if (day) {
            // RegExp(`^${day}$`, 'i') - makes case-insensitive
            dailyFoodData = await DailyFood.findOne({ day: new RegExp(`^${day}$`, 'i') }).populate([
                { path: 'morning' },
                { path: 'afternoon' },
                { path: 'evening' },
                { path: 'night' }
            ])
        }

        // console.log("dailyFoodData = ", dailyFoodData)


        return res.status(200).json({ sessions: dailyFoodData })

    } catch (err) {
        console.log("err.message = ", err.message)
        return res.status(500).json({ message: err.message })
    }
}

const addDailyFood = async (req, res) => {
    try {
      const { day, session, foodId } = req.body;
      const DailyFood = req.models?.DailyFood;
      if (!DailyFood) {
        return res.status(500).json({ message: 'DailyFood model not available' });
      }
      const validSessions = ['morning', 'afternoon', 'evening', 'night'];
      if (!validSessions.includes(session)) {
        return res.status(404).json({ message: 'Session name invalid' });
      }
  
      // Normalize day (capitalize first letter only)
      const formattedDay = day.charAt(0).toUpperCase() + day.slice(1).toLowerCase();
  
      // Normalize foodId to array
      const foodIds = Array.isArray(foodId) ? foodId : [foodId];
  
      const dailyFoodExist = await DailyFood.exists({ day: formattedDay });
  
      if (!dailyFoodExist) {
        const newDailyFood = new DailyFood({
          day: formattedDay,
          morning: [],
          afternoon: [],
          evening: [],
          night: []
        });
  
        newDailyFood[session] = foodIds;
  
        await newDailyFood.save();
        return res.status(200).json({ message: 'Successfully stored' });
      }
  
      const existingDailyFood = await DailyFood.findOne({ day: formattedDay });
  
      foodIds.forEach(id => {
        if (!existingDailyFood[session].includes(id)) {
          existingDailyFood[session].push(id);
        }
      });
  
      await existingDailyFood.save();
  
      return res.status(200).json({ message: 'Successfully stored' });
  
    } catch (err) {
      return res.status(500).json({ message: err.message });
    }
  };
  

const deleteDailyFood = async (req, res) => {
    try {

        const { dayId, session, foodId } = req.body
        console.log("dayId, session, foodId = " , dayId, session, foodId)
        const DailyFood = req.models?.DailyFood;
        if (!DailyFood) {
          return res.status(500).json({ message: 'DailyFood model not available' });
        }
        const validSessions = ['morning', 'afternoon', 'evening', 'night'];
        if (!validSessions.includes(session)) {
            return res.status(404).json({ message: "Session name invalid" })
        }

        await DailyFood.findByIdAndUpdate(
          dayId,
          { $pull: { [session]: foodId } },
          { new: true }
      );

        return res.status(200).json({ message: 'Food removed from session' });

    } catch (err) {
      console.log("err.message = " , err.message)
        return res.status(500).json({ message: err.message })
    }
}


module.exports = {
    fetchDaySession,
    deleteDailyFood,
    addDailyFood
}