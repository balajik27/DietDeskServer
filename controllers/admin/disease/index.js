
const mongoose = require('mongoose');


const fetchAllDiseaseCategories = async (req, res) => {
    try {

      const DiseaseCategory = req.models?.DiseaseCategory;
      if (!DiseaseCategory) return res.status(500).json({ success: false, message: 'DiseaseCategory model not available' });

        const diseaseCategoryList = await DiseaseCategory.find({});

        const formattedDiseaseCategoryList = diseaseCategoryList.map(category => ({
            diseaseCategoryId: category._id,
            diseaseCategoryName : category.diseaseCategoryName
        }));

        return res.status(200).json({ success: true, diseaseCategoryList: formattedDiseaseCategoryList });
    } catch (err) {
        return res.status(500).json({ success: false, message: err.message });
    }
}


const createDiseaseCategory = async (req, res) => {
    try{

        const { editId } = req.params
        const { diseaseCategoryName } = req.body

        const DiseaseCategory = req.models?.DiseaseCategory;
        if (!DiseaseCategory) return res.status(500).json({ success: false, message: 'DiseaseCategory model not available' });
    
        
        if(editId){
            const existingName = await DiseaseCategory.findOne({ diseaseCategoryName: diseaseCategoryName})
            if(existingName){
                return res.status(400).json({success: false, message: 'Disease Category already exists'})
            }

            const updatedDiseaseCategory = await DiseaseCategory.findByIdAndUpdate(editId, { diseaseCategoryName: diseaseCategoryName }, {new: true})

            return res.status(200).json({success: true, message: 'Disease Category updated', updatedDiseaseCategory})
        }

        const existingName = await DiseaseCategory.findOne({diseaseCategoryName: diseaseCategoryName})
        if(existingName){
            return res.status(400).json({success: false, message: 'Disease Category already exists'})
        }

        const newDiseaseCategory = new DiseaseCategory({
            diseaseCategoryName: diseaseCategoryName
        })

        await newDiseaseCategory.save()

        return res.status(200).json({ success: true, message: 'Disease Category created' })


    }catch(error){
        return res.status(500).json({success: false, message: error.message})
    }
}

const deleteDiseaseCategory = async(req, res)=>{
    try{
        const { diseaseCategoryId } = req.params
        if(!diseaseCategoryId){
            return res.status(400).json({success: false, message: 'Disease Category ID is required'})
        }

        const DiseaseCategory = req.models?.DiseaseCategory;
        if (!DiseaseCategory) return res.status(500).json({ success: false, message: 'DiseaseCategory model not available' });
    
        const deletedDiseaseCategory = await DiseaseCategory.findByIdAndDelete(diseaseCategoryId)

        return res.status(200).json({success: true, message: 'Disease Category deleted', deletedDiseaseCategory})
    }catch(err){
        return res.status(500).json({success: false, message: err.message})
    }
}



const fetchAllDiseaseSpecifications = async (req, res) => {
    try {
      const { diseaseCategoryId } = req.params;
      console.log("fetchAllDiseaseSpecifications categoryId = " , diseaseCategoryId)
      
      // Add validation for MongoDB ObjectId format
      if (!mongoose.Types.ObjectId.isValid(diseaseCategoryId)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid category ID format'
        });
      }
      
      const DiseaseCategory = req.models?.DiseaseCategory;
      if (!DiseaseCategory) return res.status(500).json({ success: false, message: 'DiseaseCategory model not available' });
  
      const DiseaseSpecification = req.models?.DiseaseSpecification;
      if (!DiseaseSpecification) return res.status(500).json({ success: false, message: 'DiseaseSpecification model not available' });
  
  
      const existingCategory = await DiseaseCategory.findById(diseaseCategoryId);
      if (!existingCategory) {
        return res.status(400).json({
          success: false,
          message: 'Disease Category does not exist'
        });
      }
  
      const diseaseSpecifications = await DiseaseSpecification.find({
        diseaseCategoryId: diseaseCategoryId
      });
  
      console.log("diseaseSpecifications", diseaseSpecifications);
  
      const formattedDiseaseCategoryList = diseaseSpecifications.map(specification => ({
        diseaseSpecificationId: specification._id,
        diseaseCategoryId : specification.diseaseCategoryId,
        diseaseSpecificationName: specification.diseaseSpecification,
        description:specification.description
      }));
  
      console.log("formattedDiseaseCategoryList = " , formattedDiseaseCategoryList)
      return res.status(200).json({
        success: true,
        diseaseSpecifications : formattedDiseaseCategoryList
      });
  
    } catch (error) {
      console.error('Error fetching disease specifications:', error);
      return res.status(500).json({
        success: false,
        message: error.message
      });
    }
  };
  
  
const createDiseaseSpecification = async (req, res) => {
  try {
    const { diseaseSpecificationName, diseaseCategoryId ,description} = req.body;
    const { editId } = req.params;

    // If `editId` exists, update the existing specification
    const DiseaseSpecification = req.models?.DiseaseSpecification;
    if (!DiseaseSpecification) return res.status(500).json({ success: false, message: 'DiseaseSpecification model not available' });
    
    const DiseaseCategory = req.models?.DiseaseCategory;
    if (!DiseaseCategory) return res.status(500).json({ success: false, message: 'DiseaseCategory model not available' });

    
    if (editId) {
      const existingSpecification = await DiseaseSpecification.findOne({
        diseaseCategoryId: diseaseCategoryId,
        diseaseSpecification: diseaseSpecificationName,
        description:description
      });

      if (existingSpecification) {
        return res.status(400).json({ success: false, message: 'Disease Specification already exists for this category.' });
      }

      const updatedSpecification = await DiseaseSpecification.findByIdAndUpdate(editId, { diseaseSpecification: diseaseSpecificationName ,description:description }, { new: true });
      return res.status(200).json({ success: true, message: 'Disease Specification updated successfully', updatedSpecification });
    }

    // If no `editId`, create a new disease specification
    const categoryExists = await DiseaseCategory.findById(diseaseCategoryId);
    if (!categoryExists) {
      return res.status(400).json({ success: false, message: 'Disease Category not found.' });
    }

    const specificationExists = await DiseaseSpecification.findOne({
      diseaseCategoryId: diseaseCategoryId,
      diseaseSpecification: diseaseSpecificationName,
    });

    if (specificationExists) {
      return res.status(400).json({ success: false, message: 'Disease Specification already exists for this category.' });
    }

    const newSpecification = new DiseaseSpecification({
      diseaseCategoryId: diseaseCategoryId,
      diseaseSpecification: diseaseSpecificationName,
      description:description,
    });

    await newSpecification.save();

    return res.status(201).json({ success: true, message: 'Disease Specification created successfully.' });

  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

  

const deleteDiseaseSpecification = async(req , res)=>{
    try{
        const { diseaseSpecificationId } = req.params

        const DiseaseSpecification = req.models?.DiseaseSpecification;
        if (!DiseaseSpecification) return res.status(500).json({ success: false, message: 'DiseaseSpecification model not available' });
        
        
        const existingSpecification = await DiseaseSpecification.findByIdAndDelete(diseaseSpecificationId)
        if(existingSpecification){
            return res.status(200).json({ success: true, message : "Successfully Deleted" })
        }

        return res.status(400).json({ success: false, message : "Specification does not exist" })

    }catch(error){
        return res.status(500).json({ success: false, message: error.message })
    }
}


module.exports = {
    createDiseaseCategory,
    createDiseaseSpecification,
    fetchAllDiseaseCategories,
    deleteDiseaseCategory,

    fetchAllDiseaseSpecifications,
    createDiseaseSpecification,
    deleteDiseaseSpecification,
}


// const deleteDiseaseCategory = async () => {   // TODO: Need to implement Disease
//     try{


//         // delete all disease specifications
//         await DiseaseCategory.deleteMany({})

//         return res.status(200).json({success: true, message: 'Disease Category deleted'})

//     }
//     catch(err){

//         return res.status(500).json({success: false, message: err.message})

//     }
// }

// deleteDiseaseCategory()

