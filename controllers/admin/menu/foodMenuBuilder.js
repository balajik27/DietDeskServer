
const _isArray = (data) => {
  return Array.isArray(data) ? data : data ? [data] : [];
};
const fetchFilteredFoods = async (req, res) => {
  try {
    const { FoodTypes, FoodStates, FoodNutrients } = req.query;

    const Food = req.models?.Food;
    if (!Food) {
      return res.status(500).json({ message: "Food model not available" });
    }

    const FoodTypeArray = _isArray(FoodTypes);
    const FoodStatesArray = _isArray(FoodStates);
    const FoodNutrientsArray = _isArray(FoodNutrients);

    console.log(
      "Sent Food data",
      FoodTypeArray,
      FoodStatesArray,
      FoodNutrientsArray
    );

    const filters = {};

    if (FoodTypeArray.length) filters.foodType = { $in: FoodTypeArray };
    if (FoodStatesArray.length) filters.foodState = { $in: FoodStatesArray };
    if (FoodNutrientsArray.length) {
      filters["nutrients.label"] = { $in: FoodNutrientsArray };
    }
    const FilteredFoods = await Food.find(filters).select(
      "foodName addons price _id"
    );
    console.log("FilteredFoods", FilteredFoods);
    return res.status(200).json({ success: true, foods: FilteredFoods });
  } catch (err) {
    console.log("err.message = ", err.message);
    return res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = {
  fetchFilteredFoods,
};
