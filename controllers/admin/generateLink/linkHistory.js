
const fetchLinkHistory = async (req, res) => {
  try {
    const { roomId } = req.params;
    if (!roomId) {
      return res.status(400).json({ message: "roomId is required" });
    }
    const Link = req.models?.Link;
    if (!Link) {
      return res.status(500).json({ message: 'Link model not available' });
    }
    const links = await Link.find({ roomId })
      .populate('roomId', 'roomNo')
      .populate('patientId', 'patientName patientEmail')

      const goodLinks = links
      .filter(l => l.roomId && l.patientId)
      .map(link => ({
        linkId: link._id,
        roomId: link.roomId._id,
        roomNo: link.roomId.roomNo,
        patientId: link.patientId?._id,
        patientName: link.patientId?.patientName,
        patientEmail: link.patientId?.patientEmail,
        session: link.session || null,
        expiryTime: link.expiryTime || null,   // Include expiryTime
        isSubmitted: link.isSubmitted,         // Include submission status
        submittedAt: link.submittedAt || null  // Include submission timestamp
      }));

    console.log("goodLinks = ", goodLinks)


    return res.status(200).json({
      message: "Link history fetched successfully",
      links: goodLinks
    });
  } catch (err) {
    console.log("err = ", err)
    return res.status(500).json({ message: err.message });
  }
};

module.exports = {
  fetchLinkHistory,
};
