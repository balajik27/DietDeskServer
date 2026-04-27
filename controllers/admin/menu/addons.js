

// Create Addon

const createAddon = async (req, res) => {

    try {
        const { editId } = req.params // Get from params
        const { addonName, description, price } = req.body // Get from body (Payload)
        const Addons = req.models?.Addon;
        if (!Addons) {
          return res.status(500).json({ message: 'Addons model not available' });
        }
        // Update Addon
        if (editId) {
            const existingAddon = await Addons.findOne({
                addonName: addonName,
                description: description,
                price: price,
            });
            if (existingAddon) {
                return res.status(400).json({ success: false, message: 'Addons already exists' })
            }

            const updatedAddon = await Addons.findByIdAndUpdate(editId, {
                addonName: addonName,
                description: description,
                price: price,
            }, { new: true });
            return res.status(200).json({ success: true, message: 'Addons updated successfully', updatedAddon });
        }
        //Create Addons
        const existingAddon = await Addons.findOne({
            addonName: addonName,
        });
        if (existingAddon) {
            return res.status(400).json({ success: false, message: 'Addons already exists' })
        }

        const newAddon = new Addons({
            addonName: addonName,
            description: description,
            price: price,
        })

        await newAddon.save();
        return res.status(200).json({ success: true, message: 'Addons Created Successfully' })
    }
    catch (error) {
        return res.status(500).json({ success: false, message: error.message })
    }
}


// Delete Addon
const deleteAddon = async (req, res) => {
    try {

        const { addonId } = req.params;
        const Addons = req.models?.Addon;
        if (!Addons) {
          return res.status(500).json({ message: 'Addons model not available' });
        }
        if (!addonId) {
            return res.status(400).json({ success: false, message: 'Addons does not exixts' })
        }
        const deleteAddonById = await Addons.findByIdAndDelete(addonId)
        return res.status(200).json({ success: true, message: "Addon deleted successfully" }, deleteAddonById)
    }
    catch (error) {
        return res.status(500).json({ success: false, message: error.message })
    }
}

// Fetch All Addons
const fetchAllAddons = async (req, res) => {
    try {
        const Addons = req.models?.Addon;
        if (!Addons) {
          return res.status(500).json({ message: 'Addons model not available' });
        }
        const addonsList = await Addons.find({});
        const formattedAddonsResponse = (await addonsList).map(addon => ({
            addonId: addon._id,
            addonName: addon.addonName,
            description: addon.description,
            price: addon.price,
        })
        );
        return res.status(200).json({
            success: true, addonsList: formattedAddonsResponse
        });
    }
    catch (error) {
        return res.status(500).json({ success: false, message: error.message })
    }
}

module.exports = {
    createAddon,
    deleteAddon,
    fetchAllAddons
}