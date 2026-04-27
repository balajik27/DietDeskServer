
const crypto = require("crypto");

const generatePatientCode = async () => {
  const num = await crypto.randomInt(100000, 1000000);
  return `PAT-${num}`;
};

const fetchAllPatients = async (req, res) => {
  try {
    const Patient = req.models?.Patient;
    if (!Patient) {
      return res.status(500).json({ message: "Patient model not available" });
    }
    const patients = await Patient.find()
      .populate("diseaseCategoryId", "diseaseCategoryName")
      .populate("diseaseSpecificationId", "diseaseSpecification")
      .populate("roomId", "roomNo")
      .populate("menuBuilderId", "menuBuilderName")
      .lean();

      const MenuBuilder = req.models?.MenuBuilder;
      if (!MenuBuilder) {
        return res.status(500).json({ message: "MenuBuilder model not available" });
      }
    const menuBuilders = await MenuBuilder.find({ publishStatus: "LIVE" });

    const formattedPatients = patients.map((p) => ({
      patientId: p._id,
      patientCode: p.patientCode,
      patientName: p.patientName,

      patientEmail: p.patientEmail,
      patientMobileNo: p.patientMobileNo,

      room: p.roomId ? { roomId: p.roomId._id, roomNo: p.roomId.roomNo } : null,

      diseaseCategory: p.diseaseCategoryId
        ? {
            diseaseCategoryId: p.diseaseCategoryId._id,
            diseaseCategoryName: p.diseaseCategoryId.diseaseCategoryName,
          }
        : null,

      diseaseSpecification: p.diseaseSpecificationId
        ? {
            diseaseSpecificationId: p.diseaseSpecificationId._id,
            diseaseSpecificationName:
              p.diseaseSpecificationId.diseaseSpecification, // <- correct field
          }
        : null,

      menuBuilder: p.menuBuilderId
        ? {
            menuBuilderId: p.menuBuilderId._id,
            menuBuilderName: p.menuBuilderId.menuBuilderName,
          }
        : null,
    }));

    const formattedMenuBuilders = menuBuilders.map((mb) => ({
      menuBuilderId: mb._id,
      menuBuilderName: mb.menuBuilderName,
    }));

    console.log("formattedPatients = ", formattedPatients);

    return res
      .status(200)
      .json({
        patients: formattedPatients,
        menuBuilders: formattedMenuBuilders,
      });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: err.message });
  }
};

const createPatient = async (req, res) => {
  try {
    const {
      patientName,
      patientEmail,
      patientMobileNo,
      diseaseCategoryId,
      diseaseSpecificationId,
      roomId,
      menuBuilderId,
    } = req.body;

    const Patient = req.models?.Patient;
    if (!Patient) {
      return res.status(500).json({ message: "Patient model not available" });
    }
    
    const Room = req.models?.Room;
    if (!Room) {
      return res.status(500).json({ message: "Room model not available" });
    }
    
    const patientExist = await Patient.exists({
      roomId,
    });
    if (patientExist) {
      return res
        .status(404)
        .json({ message: "Already patient in this Room No" });
    }

    let patient;

    while (!patient) {
      let patientCode = await generatePatientCode();
      try {
        patient = await Patient.create({
          patientCode,
          patientEmail,
          patientMobileNo,
          patientName,
          diseaseCategoryId,
          diseaseSpecificationId,
          roomId,
          menuBuilderId,
        });

        const roomFound = await Room.findById(roomId);
        if (roomFound) {
          roomFound.isPatientOccupied = true;
          await roomFound.save();
        }
      } catch (err) {
        // If it was a duplicate‐key error, clear patient and retry
        if (
          err.code === 11000 &&
          err.keyPattern &&
          err.keyPattern.patientCode
        ) {
          // code collided — just loop again
        } else {
          // some other error: bail out
          throw err;
        }
      }
    }

    // console.log("patient = " , patient)
    return res.status(201).json({ message: "Successfully added!", patient });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const editPatient = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      patientName,
      patientEmail,
      patientMobileNo,
      diseaseCategoryId,
      diseaseSpecificationId,
      roomId,
      menuBuilderId,
    } = req.body;

    const Patient = req.models?.Patient;
    if (!Patient) {
      return res.status(500).json({ message: "Patient model not available" });
    }
    
    const patient = await Patient.findById(id);
    if (!patient) {
      return res.status(404).json({ message: "Patient not found" });
    }

    const Room = req.models?.Room;
    if (!Room) {
      return res.status(500).json({ message: "Room model not available" });
    }

    if (roomId && roomId.toString() !== patient.roomId.toString()) {
      const roomOccupied = await Patient.exists({
        roomId,
        _id: { $ne: patient._id },
      });
      if (roomOccupied) {
        return res
          .status(400)
          .json({ message: "Already a patient in this Room No" });
      }

      await Room.findByIdAndUpdate(patient.roomId, {
        isPatientOccupied: false,
      });

      patient.roomId = roomId;

      const roomFound = await Room.findById(roomId);
      if (roomFound) {
        roomFound.isPatientOccupied = true;
        await roomFound.save();
      }
    }

    if (patientName !== undefined) patient.patientName = patientName;
    if (patientEmail !== undefined) patient.patientEmail = patientEmail;
    if (patientMobileNo !== undefined)
      patient.patientMobileNo = patientMobileNo;
    if (diseaseCategoryId !== undefined)
      patient.diseaseCategoryId = diseaseCategoryId;
    if (diseaseSpecificationId !== undefined)
      patient.diseaseSpecificationId = diseaseSpecificationId;
    if (menuBuilderId !== undefined) patient.menuBuilderId = menuBuilderId;

    await patient.save();
    return res
      .status(200)
      .json({ message: "Successfully updated!", stauts: true });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

const deletePatient = async (req, res) => {
  try {
    const { patientId } = req.params;
    console.log("patientId = ", patientId);

    const Patient = req.models?.Patient;
    if (!Patient) {
      return res.status(500).json({ message: "Patient model not available" });
    }
    
    const Room = req.models?.Room;
    if (!Room) {
      return res.status(500).json({ message: "Room model not available" });
    }
    
    const Link = req.models?.Link;
    if (!Link) {
      return res.status(500).json({ message: "Link model not available" });
    }
    
    const patient = await Patient.findById(patientId).select("roomId");

    await Room.findByIdAndUpdate(patient.roomId, {
      isPatientOccupied: false,
    });

    await Link.deleteMany({ patientId });

    await Patient.findByIdAndDelete(patientId);
    return res.status(200).json({ message: "Patient deleted successfully" });
  } catch (err) {
    console.log("err = ", err);
    return res.status(500).json({ message: err.message });
  }
};

module.exports = {
  fetchAllPatients,
  deletePatient,
  createPatient,
  editPatient,
};
