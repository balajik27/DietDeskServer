
const getPatientFoods = async (req, res) => {
  try {
    const PatientFood = req.models?.PatientFood;
    if (!PatientFood) {
      return res.status(500).json({ message: "PatientFood model not available" });
    }

    
    // 1) load everything, as before
    const docs = await PatientFood.find({})
      .populate({
        path: 'patientId',
        select: 'patientCode patientName'
      })
      .populate({
        path: 'patientFoods',
        select: 'foodName foodType foodState addons',
        populate: {
          path: 'addons',
          select: 'addonName'
        }
      })
      .populate({
        path: 'linkId', 
        select: 'linkId session roomId',
          populate: {
            path:'roomId',
            select:'roomNo',
          }
      })
      .lean(); // <- critical to make spread/destructuring safe & fast

     
    // 2) if nothing, short‑circuit
    // if (!docs || docs.length === 0) {
    //   return res.status(404).json({ message: 'No food records found for this patient' });
    // }

    // 3) map over each PatientFood doc…
    const patientFoods = docs
                .filter(doc => doc.linkId)
                .map(doc => {
                  // rename each food's _id → foodId, and each addon's _id → addonId
                  const renamedFoods = doc.patientFoods.map(food => {
                    const { _id: foodId, addons, ...restOfFood } = food;

                    const renamedAddons = (addons || []).map(addon => {
                      const { _id: addonId, addonName } = addon;
                      return { addonId, addonName };
                    });

                    return {
                      foodId,
                      ...restOfFood,
                      addons: renamedAddons
                    };
                  });

      return {
        ...doc,
        patientFoods: renamedFoods
      };
    });

    return res.status(200).json({ patientFoods });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};



const createPatientFood = async (req, res) => {
  try {
    const { patientFoods, patientId, linkId, roomId } = req.body;  // assuming submittedAt is passed from frontend

    const PatientFood = req.models?.PatientFood;
    const Link = req.models?.Link;

    if (!PatientFood) {
      return res.status(500).json({ message: "PatientFood model not available" });
    }

    if (!Link) {
      return res.status(500).json({ message: "Link model not available" });
    }

    
    // Find the link and check if it's already submitted
    const generatedLink = await Link.findById(linkId);
    if (!generatedLink) {
      return res.status(404).json({ info: 'not_found', message: "Link not found" });
    }

    // Check if the link has expired
    const currentTime = new Date(); // Get the current date and time
    if (generatedLink.expiryTime && currentTime > new Date(generatedLink.expiryTime)) {
      return res.status(400).json({ info: 'expired', message: "This link has expired" });
    }
      
    // If the link is already marked as submitted, prevent further submissions
    if (generatedLink.isSubmitted) {
      return res.status(400).json({ info: 'submitted', message: "This link has already been submitted" });
    }

  

    // Check if the link has already been submitted
    const existingPatientFood = await PatientFood.findOne({
      patientId,
      linkId,
      roomId
    });

    if (existingPatientFood) {
      return res.status(500).json({
        info: 'submitted',
        message: "Food details have already been submitted for this link"
      });
    }

    // Create new patient food details and use the submittedAt passed from the frontend (assumed to be UTC)
    const patientFoodDetails = new PatientFood({
      patientFoods,
      patientId,
      linkId,
      roomId,
    });

    // Save the new food details
    await patientFoodDetails.save();

    // Update the link's isSubmitted field to true
    generatedLink.isSubmitted = true;
    await generatedLink.save();

    return res.status(200).json({
      info : 'success',
      message: "Your food will be prepared soon",
      patientFoodDetails
    });
  } catch (err) {
    return res.status(500).json({ status: 'server_error', message: err.message });
  }
};


// const createPatientFood = async (req, res) => {
//   try {
//     const { patientFoods, patientId, linkId, roomId } = req.body;
//     const PatientFood = req.models?.PatientFood;
//     if (!PatientFood) {
//       return res.status(500).json({ message: "PatientFood model not available" });
//     }
//     const patientFoodDetails = new PatientFood({
//       patientFoods,
//       patientId,
//       linkId,
//       roomId
//     });

//     await patientFoodDetails.save()

//     return res.status(200).json({ message: "Your food will be prepared soon", patientFoodDetails })

//   } catch (err) {
//     return res.status(500).json({ message: err.message })
//   }
// }



module.exports = {
  getPatientFoods,
  createPatientFood,
}