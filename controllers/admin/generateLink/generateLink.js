
const fetchPatientRooms = async(req, res) => {
  try {
    const Room = req.models?.Room;
    if (!Room) return res.status(500).json({ success: false, message: 'Room model not available' });
    
    
    const rooms = await Room.find({ isPatientOccupied : true }).lean();
    
    const formatted = rooms.map(room => ({
      roomId: room._id.toString(),
      roomNo: room.roomNo
    }));

    console.log("formatted rooms =", formatted);
    return res.status(200).json({ rooms: formatted });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
}

const generateLink = async (req, res) => {
  try {
    const { roomId, session, expiryDate } = req.body;
    const Patient = req.models?.Patient;
    if (!Patient) return res.status(500).json({ success: false, message: 'Patient model not available' });
    
    const Link = req.models?.Link;
    if (!Link) return res.status(500).json({ success: false, message: 'Link model not available' });

    if (!roomId || !session) {
      return res.status(400).json({ success: false, message: "roomId and session are required" });
    }

    // Check for patient existence
    const patient = await Patient.findOne({ roomId }).select('_id');
    if (!patient) {
      return res.status(404).json({ success: false, message: "Patient not found" });
    }

    // Check if link already exists
    const linkExists = await Link.findOne({
      roomId,
      patientId: patient._id,
      session: session.toLowerCase(),
    });

    if (linkExists) {
      console.log("Already generated = ", linkExists);
      return res.status(200).json({ isAlreadyGenerated: true, generatedLinkId: linkExists._id });
    }

    // Create the new link object
    const newLink = new Link({
      roomId,
      patientId: patient._id,
      session: session.toLowerCase(),
      expiryTime: new Date(expiryDate) // Store UTC directly
    });

    // Save the new link
    const generatedLink = await newLink.save();
    console.log("new link = ", generatedLink);

    return res.status(200).json({ isAlreadyGenerated: false, generatedLinkId: generatedLink._id });

  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};


module.exports = {
  generateLink,
  fetchPatientRooms
}


// {
//   "roomId": "someRoomId",
//   "session": "session1",
//   "expiryDate": "2025-09-10",  // The expiration date in YYYY-MM-DD format
//   "expiryTime": "14:30"        // The expiration time in HH:MM format (24-hour format)
// }