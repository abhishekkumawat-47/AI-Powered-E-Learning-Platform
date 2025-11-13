const { userModel } = require("../models/userModel");

const UpdateRole = async (req, res) => {
  try {
    // The mistake is here - find() returns an array, not a single document
    // Should use findById() instead
    const user = await userModel.findById(req.params.id);
    
    if (!user) return res.status(404).json({ message: 'User not found' });
    
    if (user.role === 'user') {
      user.role = 'admin';
      await user.save();
      return res.status(200).json({ message: 'User role updated to Admin' });
    }
    
    if (user.role === 'admin') {
      user.role = 'user';
      await user.save();
      return res.status(200).json({ message: 'Role updated successfully' });
    }

  } catch (error) {
    console.error("Update role error:", error);
    return res.status(500).json({ error: error.message });
  }
}

module.exports = UpdateRole;