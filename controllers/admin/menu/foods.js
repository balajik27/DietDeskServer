
const mongoose = require("mongoose");

const fetchFoods = async (req, res) => {
  try {
    const Food = req.models?.Food;
    if (!Food) {
      return res.status(500).json({ message: "Food model not available" });
    }
    const foods = await Food.find().populate({
      path: "addons",
      select: "addonName", // Only fetch addonName (not description or price)
    });

    // Optionally format the result if needed
    const formattedFoods = foods.map((food) => ({
      foodId: food._id,
      foodName: food.foodName,
      nutritionalInfo: food.nutritionalInfo,
      image: food.image,
      foodType: food.foodType,
      foodState: food.foodState,
      nutrients: food.nutrients,
      price: food.price,
      addons: food.addons.map((addon) => ({
        value: addon._id,
        label: addon.addonName,
      })),
    }));

    console.log("formattedFoods = ", formattedFoods);

    return res.status(200).json({ success: true, foods: formattedFoods });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const createOrEditFood = async (req, res) => {
  try {
    const {
      foodName,
      nutritionalInfo,
      foodType,
      foodState,
      nutrients,
      price,
      addons,
    } = req.body;
    const { editId } = req.params;

    const Food = req.models?.Food;
    if (!Food) {
      return res.status(500).json({ message: "Food model not available" });
    }
    const Addons = req.models?.Addon;
    if (!Addons) {
      return res.status(500).json({ message: "Addons model not available" });
    }

    let validAddons = [];
    if (Array.isArray(addons) && addons.length > 0) {
      for (let i = 0; i < addons.length; i++) {
        if (mongoose.isValidObjectId(addons[i])) {
          let addonAvailable = await Addons.exists({ _id: addons[i] });
          if (addonAvailable) {
            validAddons.push(addons[i]);
          }
        }
      }
    }

    if (Array.isArray(nutrients) && nutrients.length > 0) {
      const validNutrients = nutrients.every(
        (item) => item.label && item.value
      );
      if (!validNutrients) {
        return res
          .status(400)
          .json({ success: false, message: "Invalid nutrients format" });
      }
    }

    if (mongoose.isValidObjectId(editId) && editId) {
      console.log("Edit food");

      const existingFood = await Food.exists({ _id: editId });
      if (!existingFood) {
        return res
          .status(400)
          .json({ success: false, message: "Food not available" });
      }

      await Food.findByIdAndUpdate(editId, {
        foodName,
        nutritionalInfo,
        foodType,
        foodState,
        nutrients,
        price,
        addons: validAddons,
      });

      return res.status(200).json({ success: true, message: "Food updated" });
    }

    console.log("Create food");

    const existingFoodName = await Food.findOne({ foodName });
    if (existingFoodName) {
      return res
        .status(400)
        .json({ success: false, message: "Food Name already exists" });
    }

    const newFood = new Food({
      foodName,
      nutritionalInfo,
      foodType,
      foodState,
      nutrients,
      price,
      addons: validAddons,
    });

    await newFood.save();

    return res
      .status(200)
      .json({ success: true, message: "Food saved successfully" });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const deleteFood = async (req, res) => {
  try {
    const { foodId } = req.params;
    const Food = req.models?.Food;
    if (!Food) {
      return res.status(500).json({ message: "Food model not available" });
    }
    if (!mongoose.isValidObjectId(foodId)) {
      return res.status(400).json({ message: "Not Valid object Id" });
    }

    await Food.findByIdAndDelete(foodId);

    return res
      .status(200)
      .json({ success: true, message: "Food deleted successfully" });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  fetchFoods,
  createOrEditFood,
  deleteFood,
};

// const fetchFoods =  async(req , res)=>{
//     try{
//         const foods = await Food.find();

//         let formattedFoods = []

//         for(let i=0; i<foods.length; i++){
//             let food = foods[i]

//             let formattedAddons = []
//                 for(let j=0;j<food.addons.length; j++){
//                     let addonData = await Addons.findById(food.addons[j]).select('addonName')
//                     if(addonData){
//                         formattedAddons.push({
//                             addonId : addonData._id,
//                             addonName : addonData.addonName
//                         })
//                     }
//                 }
//                 formattedFoods.push({
//                     ...food,
//                     addons : formattedAddons
//                 })
//         }

//         return res.status(200).json({ success : true , foods : formattedFoods })

//     }catch(error){
//         return res.status(500).json({success: false, message: error.message})
//     }
// }
