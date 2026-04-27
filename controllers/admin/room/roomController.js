
const fetchRooms = async (req, res) => {
    try {
      const Room = req.models?.Room;
      if (!Room) {
        return res.status(500).json({ message: "Room model not available" });
      }
      
      const rooms = await Room.find().lean();
      
      const formatted = rooms.map(room => ({
        roomId: room._id.toString(),
        roomNo: room.roomNo
      }));
  
      console.log("formatted rooms =", formatted);
      return res.status(200).json({ rooms: formatted });
    } catch (err) {
      return res.status(500).json({ message: err.message });
    }
};
  

const createRoom = async(req , res)=>{
    try{

        const { roomNo } = req.body
        console.log("req.body = " , req.body)

        const Room = req.models?.Room;
        if (!Room) {
          return res.status(500).json({ message: "Room model not available" });
        }
    
        
        const roomExist = await Room.exists({ roomNo })
        if(roomExist){
            return res.status(500).json({ message : 'Room already exist' })
        }

        const room = await Room({
            roomNo
        })

        const formattedRoom  = {
            roomId:room._id,
            roomNo:room.roomNo
        } 
        await room.save()

        return res.status(200).json({ message : "Room created successfully" , room:formattedRoom  })
        
    }catch(err){
        return res.status(500).json({ message : err.message })
    }
}

const editRoom = async (req, res) => {
    try {
      const { id } = req.params;
      const { roomNo } = req.body;
      const Room = req.models?.Room;
      if (!Room) {
        return res.status(500).json({ message: "Room model not available" });
      }
      
 
      const room = await Room.findById(id);
      if (!room) {
        return res.status(404).json({ message: "Room not found" });
      }
  
   
      const roomExist = await Room.exists({ roomNo, _id: { $ne: id } });
      if (roomExist) {
        return res.status(400).json({ message: "Room already exist" });
      }
  

      room.roomNo = roomNo;
      await room.save();
  
      const formattedRoom = {
        roomId: room._id,
        roomNo: room.roomNo
      };
  
      return res
        .status(200)
        .json({ message: "Room updated successfully", room: formattedRoom });
    } catch (err) {
      return res.status(500).json({ message: err.message });
    }
};


const deleteRoom = async(req , res)=>{
    try{
      const Room = req.models?.Room;
      if (!Room) {
        return res.status(500).json({ message: "Room model not available" });
      }
      
        const { roomId } = req.params
        await Room.findByIdAndDelete(roomId)
        return res.status(200).json({ message : "Deleted Successfully" });


    }catch(err){
      return res.status(500).json({ message: err.message });
    }
}


module.exports = {
    fetchRooms,
    createRoom,
    editRoom,
    deleteRoom
}