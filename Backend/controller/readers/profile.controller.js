const Profile = require("../../model/profile.model");

module.exports.getProfile = async (req, res) => {
    try {
        const reader = await Profile.getReaderProfile(req.user.id);
        res.json(reader);
    } catch(err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
}

module.exports.updateProfile = async (req, res) => {
    try {
        await Profile.updateReaderProfile(req.body, req.user.id);
        res.json({ message: "Profile updated" });
    } catch(err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
}