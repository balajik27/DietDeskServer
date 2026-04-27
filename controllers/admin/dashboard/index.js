const giveDataCount = async (req, res) => {
  try {
    const diseaseCount      = await req.models.DiseaseCategory.countDocuments();
    const foodCount         = await req.models.Food.countDocuments();
    const menuBuilderCount  = await req.models.DynamicMenuBuilder.countDocuments();

    res.status(200).json({ diseaseCount, foodCount, menuBuilderCount });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
module.exports = {
  giveDataCount
}