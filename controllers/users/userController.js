const User = require("../../models/User");
// GET /api/users - Fetch all users
const getUsers = async (req, res) => {
  try {
    const users = await User.findAll();
 res.status(200).json(users);
  } catch (err) {
 
    res.status(500).json({ message: "Error fetching the deals data" });
  }
};
module.exports = {getUsers};