const mongoose = require("mongoose");

const fetchAllDynamicMenuBuilder = async (req, res) => {
  try {
    const MenuBuilder = req.models?.MenuBuilder;
    if (!MenuBuilder) {
      return res.status(500).json({ message: 'MenuBuilder model not available' });
    }
    const menuBuilders = await MenuBuilder.find();

    const formattedMenuBuilders = menuBuilders.map(mb => ({
      menuBuilderId: mb._id,
      menuBuilderName: mb.menuBuilderName,
      publishStatus: mb.publishStatus
    }));

    return res.status(200).json({ menuBuilders: formattedMenuBuilders });

  } catch (err) {
    console.error("Error in fetchAllDynamicMenuBuilder:", err);
    return res.status(500).json({ message: "Server error: " + err.message });
  }
};

const toggleLiveMenuBuilder = async(req , res)=>{
  try{

    const { menuBuilderId } = req.params
    const MenuBuilder = req.models?.MenuBuilder;
    if (!MenuBuilder) {
      return res.status(500).json({ message: 'MenuBuilder model not available' });
    }
    console.log("menuBuilderId for toggle = " , menuBuilderId)

    const menuBuilder = await MenuBuilder.findById(menuBuilderId)
    if(!menuBuilder){
      return res.status(404).json({ message : 'Menu builder not found' }) 
    }

    if(menuBuilder.publishStatus == 'LIVE'){
      menuBuilder.publishStatus = "NOT_LIVE"
    } else if(menuBuilder.publishStatus == 'NOT_LIVE' || menuBuilder.publishStatus == 'DRAFT'){
      menuBuilder.publishStatus = "LIVE"
    } else {
      menuBuilder.publishStatus = "DRAFT"
    }

    console.log("'Status Live Success'")
    
    await menuBuilder.save()

    return res.status(200).json({ message : 'Status Live Success' })

  }catch(err){
    console.error("Error in toggleLiveMenuBuilder:", err);
    return res.status(500).json({ message: "Server error: " + err.message });
  }
}


const fetchDynamicMenuBuilder = async (req, res) => {
  try {
    const { menuBuilderId } = req.params;
    const DynamicMenuBuilder = req.models?.DynamicMenuBuilder;
    if (!DynamicMenuBuilder) {
      return res.status(500).json({ message: 'DynamicMenuBuilder model not available' });
    }
    if(menuBuilderId == 'new'){
      return res.status(400).json({ message: "menuBuilderId is new." });
    }

    if (!mongoose.Types.ObjectId.isValid(menuBuilderId)) {
      return res.status(400).json({ message: "Invalid menuBuilderId format." });
    }

    const dynamicMenuBuilder = await DynamicMenuBuilder.findById(menuBuilderId).lean();

    if (!dynamicMenuBuilder) {
      return res.status(404).json({ message: "MenuBuilder not found." });
    }

    return res.status(200).json({ dynamicMenuBuilder });
  } catch (err) {
    console.error("Error in fetchDynamicMenuBuilder:", err);
    return res.status(500).json({ message: "Server error: " + err.message });
  }
};



const fetchMenusFromMenuBuilder = async (req, res) => {
  try {
    const { menuBuilderId } = req.params;

    // 1) Reject the "new" placeholder
    if (menuBuilderId === 'new') {
      return res.status(400).json({ message: "menuBuilderId cannot be 'new' when fetching menus." });
    }

    // 2) Validate it’s a real ObjectId
    if(!mongoose.Types.ObjectId.isValid(menuBuilderId)) {
      return res.status(400).json({ message: "Invalid menuBuilderId format." });
    }
    const MenuBuilder = req.models?.MenuBuilder;
    if (!MenuBuilder) {
      return res.status(500).json({ message: 'MenuBuilder model not available' });
    }
    const DynamicMenuBuilder = req.models?.DynamicMenuBuilder;
    if (!DynamicMenuBuilder) {
      return res.status(500).json({ message: 'DynamicMenuBuilder model not available' });
    }
    const menuBuilder = await MenuBuilder.findById(menuBuilderId).select('publishStatus menuBuilderName');
      if(!menuBuilder){
        return res.status(404).json({ message : 'Menu Builder not found' })
      }

    const menulists = await DynamicMenuBuilder.find({ menuBuilderId }).populate([
      { path: 'diseaseCategoryId', select: 'diseaseCategoryName' },
      { path: 'diseaseSpecificationId', select: 'diseaseSpecification' },
      { path: 'morning' , select: 'foodName' },
      { path: 'afternoon' , select: 'foodName' },
      { path: 'evening' , select: 'foodName' },
      { path: 'night' , select: 'foodName' },
  ]);
    
    // .select('diseaseCategoryId diseaseSpecificationId')

    const formattedMenus = menulists.map(mb => {
      const formatFoodList = (foods) =>
        foods.map(food => ({
          foodId: food._id,
          foodName: food.foodName
        }));
    
      return {
        ...mb.toObject(), // Ensure it's a plain JS object
        menuId : mb._id,
        diseaseCategory: {
          diseaseCategoryId: mb.diseaseCategoryId?._id,
          diseaseCategoryName: mb.diseaseCategoryId?.diseaseCategoryName
        },
        diseaseSpecification: {
          diseaseSpecificationId: mb.diseaseSpecificationId?._id,
          diseaseSpecificationName: mb.diseaseSpecificationId?.diseaseSpecification
        },
        morning: formatFoodList(mb.morning),
        afternoon: formatFoodList(mb.afternoon),
        evening: formatFoodList(mb.evening),
        night: formatFoodList(mb.night)
      };
    });
    

    console.log("formattedMenus = " , formattedMenus)
console.log("menuBuilderName",menuBuilder.menuBuilderName);


    return res.status(200).json({menulists: formattedMenus , publishStatus : menuBuilder.publishStatus ,menuBuilderName: menuBuilder.menuBuilderName });

  } catch (err) {
    // console.error("Error in fetchDynamicMenuBuilder:", err);
    console.error("Error in fetchMenusFromMenuBuilder:", err);
    return res.status(500).json({ message: "Server error: " + err.message });
  }
};

  
const createMenuForDisease = async (req, res) => {
  try {
      const { menuBuilderId } = req.params;
      const {
        menuBuilderName,
        diseaseCategoryId,
        diseaseSpecificationId,
        session,
        foodIds,
      } = req.body;

      console.log("menuBuilderId = " , menuBuilderId)

      console.log("Req body" ,  menuBuilderName,
        diseaseCategoryId,
        diseaseSpecificationId,
        session,
        foodIds,)

      const MenuBuilder = req.models?.MenuBuilder;
      if (!MenuBuilder) {
        return res.status(500).json({ message: 'MenuBuilder model not available' });
      }
      const DynamicMenuBuilder = req.models?.DynamicMenuBuilder;
      if (!DynamicMenuBuilder) {
        return res.status(500).json({ message: 'DynamicMenuBuilder model not available' });
      }
  
      if (!menuBuilderName) {
        return res.status(400).json({ message: "menuBuilderName is required." });
      }
      if (!diseaseCategoryId) {
        return res.status(400).json({ message: "diseaseCategoryId is required." });
      }
      if (!diseaseSpecificationId) {
        return res.status(400).json({ message: "diseaseSpecificationId is required." });
      }

      const VALID_SESSIONS = ["morning", "afternoon", "evening", "night"];

      if (!session || !VALID_SESSIONS.includes(session)) {
        return res.status(400).json({ message: `Invalid session. Must be one of: ${VALID_SESSIONS.join(", ")}` });
      }
      if (!Array.isArray(foodIds) || foodIds.length === 0) {
        return res.status(400).json({ message: "foodIds must be a non-empty array." });
      }
  
      if (menuBuilderId != 'new') {

        const menuBuilderFound = await MenuBuilder.findOne({ _id : menuBuilderId })
        if(menuBuilderFound){

          menuBuilderFound.menuBuilderName = menuBuilderName
          await menuBuilderFound.save()

          
          const dynamicMenuBuilderExist = await DynamicMenuBuilder.exists({ menuBuilderId }) 
          if(dynamicMenuBuilderExist){

            const dynamicMenuBuilder = await DynamicMenuBuilder.findOne({
                    menuBuilderId,
                    diseaseCategoryId,
                    diseaseSpecificationId,
                  });
                  
              if(dynamicMenuBuilder){

                // pull out existing IDs as strings
              const existing = dynamicMenuBuilder[session].map(id => id.toString());

              // pull out incoming IDs as strings
              const incoming = foodIds.map(id => id.toString());

              // make one unique set of strings
              const uniqueStrings = Array.from(new Set([...existing, ...incoming]));

              // convert back to ObjectId instances
              dynamicMenuBuilder[session] = uniqueStrings.map(str => new mongoose.Types.ObjectId(str));

              console.log("dynamicMenuBuilder[session] = " , dynamicMenuBuilder[session])
              await dynamicMenuBuilder.save();
                
                return res.status(200).json({ message: "Successfully added to existing menu!" , dynamicMenuBuilder : dynamicMenuBuilder });

              } else {

                let dynamicMenuBuilderNew = new DynamicMenuBuilder({
                  menuBuilderId,
                  diseaseCategoryId,
                  diseaseSpecificationId,
                  [session]: foodIds,
                });
        
                console.log("dynamicMenuBuilderNew = " , dynamicMenuBuilderNew)
                
          
                await dynamicMenuBuilderNew.save();
          
                return res.status(201).json({ message: "Menu successfully created!" , dynamicMenuBuilder : dynamicMenuBuilderNew });

              }

          } else {
            return res.status(404).json({ message: "Dynamic MenuBuilder not found for update." });
          }
        } else {
          return res.status(404).json({ message: "Menu builder not found for update." });
        }

      } else {

        const existingBuilder = await MenuBuilder.findOne({ menuBuilderName });
        if (existingBuilder) {
          return res.status(409).json({ message: "menuBuilderName already exists." });
        }
  
        let menuBuilder = new MenuBuilder({ menuBuilderName });
        menuBuilder = await menuBuilder.save();

        console.log("menuBuilder = " , menuBuilder)
  
        let dynamicMenuBuilder = new DynamicMenuBuilder({
          menuBuilderId: menuBuilder._id,
          diseaseCategoryId,
          diseaseSpecificationId,
          [session]: foodIds,
        });

        console.log("dynamicMenuBuilder = " , dynamicMenuBuilder)
        
  
        await dynamicMenuBuilder.save();
  
        return res.status(201).json({ message: "Menu successfully created!" , dynamicMenuBuilder : dynamicMenuBuilder });
      }
    } catch (err) {
      console.error("Error in createMenuForDisease:", err);
      return res.status(500).json({ message: "Server error: " + err.message });
    }
  };


  const deleteDynamicMenuById = async (req, res) => {
    try {
      const { id } = req.params;
  
      const MenuBuilder = req.models?.MenuBuilder;
      if (!MenuBuilder) {
        return res.status(500).json({ message: 'MenuBuilder model not available' });
      }
      const deleted = await MenuBuilder.findByIdAndDelete(id);
  
      if (!deleted) {
        return res.status(404).json({ message: 'Menu not found' });
      }
  
      return res.status(200).json({ message: 'Menu deleted successfully' });
    } catch (err) {
      console.error('Error deleting menu:', err);
      return res.status(500).json({ message: 'Server error: ' + err.message });
    }
  };
  
  module.exports = {
    fetchDynamicMenuBuilder,
    createMenuForDisease,
    fetchAllDynamicMenuBuilder,
    fetchMenusFromMenuBuilder,
    deleteDynamicMenuById,
    toggleLiveMenuBuilder
  };
  