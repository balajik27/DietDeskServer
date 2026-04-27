// const { Link } = require("../../../models/generateLink/generateLink.schema");
// const { MenuBuilder, DynamicMenuBuilder } = require("../../../models/menu/dynamicMenuBuilder.schema")
// const { Patient } = require("../../../models/patient/patient.schema")

const getPatientMeta = async(patientId , Patient)=>{

        const patient = await Patient.findById(patientId)
                            .populate('diseaseCategoryId' , 'diseaseCategoryName')
                            .populate('diseaseSpecificationId' , 'diseaseSpecification')
                            .populate('roomId' , 'roomNo')
        if(!patient){
            throw new Error('Patient not found');
        }


        return {
            patientId: patient._id,
            patientName: patient.patientName,
            roomId: patient.roomId?._id,
            roomNo: patient.roomId?.roomNo,
            diseaseCategory: patient.diseaseCategoryId
            ? {
                diseaseCategoryId:   patient.diseaseCategoryId._id,
                diseaseCategoryName: patient.diseaseCategoryId.diseaseCategoryName
              }
            : null,
    
          diseaseSpecification: patient.diseaseSpecificationId
            ? {
                diseaseSpecificationId:   patient.diseaseSpecificationId._id,
                diseaseSpecificationName: patient.diseaseSpecificationId.diseaseSpecification              // <- correct field
              }
            : null,
  
            menuBuilderId : patient.menuBuilderId
        }
}

const fetchMenu = async(menuBuilderId , diseaseCategoryId , diseaseSpecificationId, session , MenuBuilder , DynamicMenuBuilder )=>{

    const menuBuilder = await MenuBuilder.exists({ _id : menuBuilderId})
    if(menuBuilder){
        const menuDoc = await DynamicMenuBuilder.findOne({ menuBuilderId , diseaseCategoryId , diseaseSpecificationId })
                                    .populate({                              // 1st-level: the session array
                                        path: session,                         // e.g. 'morning'
                                        select: 'foodName foodType addons',    // fields to keep from Food
                                        populate: {                            // 2nd-level: addons of each Food
                                            path: 'addons',
                                            select: 'addonName description price'
                                        }
                                    })
                                // .populate(session ,  "foodId foodName foodType addons")

        if(!menuDoc) return null

        const sessionMenu = menuDoc[session]
        console.log("sessionMenu = " , sessionMenu)
        const enrichedMenu = sessionMenu.map(food => ({
            ...food.toObject(),
            foodId: food._id,
            addons: food.addons.map(addon => ({
                ...addon.toObject(),
                addonId: addon._id
            }))
        }));
    
        console.log("enrichedMenu = " , enrichedMenu)
        return enrichedMenu;
    }

    return null
}


const fetchPatientFoodMenu = async(req , res)=>{
    try{
        const linkId = req.params.linkId;

        const Link = req.models?.Link;
        if (!Link) {
          return res.status(500).json({ message: 'Link model not available' });
        }
        const MenuBuilder = req.models?.MenuBuilder;
        if (!MenuBuilder) {
          return res.status(500).json({ message: 'MenuBuilder model not available' });
        }
        const DynamicMenuBuilder = req.models?.DynamicMenuBuilder;
        if (!DynamicMenuBuilder) {
          return res.status(500).json({ message: 'DynamicMenuBuilder model not available' });
        }
        const Patient = req.models?.Patient;
        if (!Patient) {
          return res.status(500).json({ message: 'Patient model not available' });
        }
        const generatedLinkId = await Link.findById(linkId)
        if(!generatedLinkId){
            return res.status(404).json({ info: 'not_found', message: 'Link not found' });
        }
        console.log("generatedLinkId = " , generatedLinkId)

        // Check if the link has expired
        const currentTime = new Date();
        if (generatedLinkId.expiryTime && currentTime > new Date(generatedLinkId.expiryTime)) {
            return res.status(400).json({ info: 'expired', message: 'This link has expired' });
        }

          // Check if the link is already submitted
        if (generatedLinkId.isSubmitted) {
            return res.status(400).json({ info: 'submitted', message: 'This link has already been submitted' });
        }
  
        
  

        const patientId = generatedLinkId.patientId;
        const session = generatedLinkId.session;

        const patientData = await getPatientMeta(patientId , Patient)
        const menu = await fetchMenu(
                            patientData.menuBuilderId, 
                            patientData.diseaseCategory.diseaseCategoryId, 
                            patientData.diseaseSpecification.diseaseSpecificationId,
                            session,
                            MenuBuilder,
                            DynamicMenuBuilder
                        )
        if (!menu) return res.status(404).json({ message: 'Menu not found' });
           

        // Send expiryTime as part of the response so frontend can calculate session active time
        let patientDetails = {
            ...patientData,
            session: session,
            expiryTime: generatedLinkId.expiryTime // Send the expiryTime to the frontend
        };
            
        console.log("patientDetails = " , patientDetails)

        return res.status(200).json({ info : 'success', patientDetails , patientMenuDetails : menu })

    }catch(err){
        console.log(err)
        return res.status(500).json({ status: 'server_error', message : err.message })
    }
}

module.exports = {
    fetchPatientFoodMenu
}

// export type TPatientMetaInfo = {
//     patientId: string;
//     patientName: string;
//     roomNo: string | number;
//     diseaseCategoryName: string;
//     diseaseSpecificationName: string;
//     session: MealTime;
//     sessionActiveTime: Date;
// }

// type PatientApiCall = {
//     patientDetails:TPatientMetaInfo;
//     patientMenuDetails:TPatientFood;
// }

// export type TPatientFood = {
//     foodId:string,
//     foodName:string,
//     foodType:string,
//     addons:TAddonsData[];
// }

// export type TAddonsData = {
//     addonId?: string;
//     addonName: string;
//     description?: string;
//     price?: number;
// }