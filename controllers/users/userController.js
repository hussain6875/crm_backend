const userService = require("../../services/users/userService");
const { authenticateUser, createJwtToken,isValidEmail} = require("../../services/authService");
// GET /api/users - Fetch all users
const getUsers = async (req, res) => {
  try {
    const users = await userService.getAllUsers();
    res.status(200).json(users);
  } catch (err) {
    res.status(500).json({ message: "Error fetching users" });
  }
};
// GET /api/users/:id - Fetch user by id
const getUserById = async (req, res) => {
  try {
    const user = await userService.getUserById(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });
    res.status(200).json(user);
    console.log("succesfully get the user info");
  } catch (err) {
    res.status(500).json({ message: "Error fetching user" });
  }
};
// POST /api/users/register - Create user
const createUser = async (req, res) => {
  try {
    const user = await userService.createUser(req.body);
    console.log(user);
    res.status(201).json(user);
  } catch (err) {  
    res.status(500).json({ message: "Error creating user" });
  }
};

// POST /api/users/login - User login
const loginUser = async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required" });
  }
  try {
    const user = await authenticateUser(email, password);
    if (!user) {
      return res.status(401).json({ message: "Invalid email or password" });
    }
    // Generate JWT using authService
    const token = createJwtToken({ userId: user.userId, email: user.email });
    res.status(200).json({ message: "Login successful", token, user });
  } catch (err) {
    res.status(500).json({ message: "Error logging in" });
  }
};


// POST /api/users/forgot-password - For getting the password for an existing customer
const resetPassword=async(req,res)=>{
  const{email,newPassword} = req.body;
  if (!email|| !newPassword) {
    return res.status(400).json({ message: "Email and password is required" });
  }
   try {
    const user = await isValidEmail(email);
    if (!user) {
      return res.status(401).json({ message: "Invalid email.." });
    }
    // Update exisiting pasword with a new one...
    const updatedUser = await userService.updatePassword(email,newPassword);
  } catch (err) {
    res.status(500).json({ message: "Error while resetting the password." });
  }

}
module.exports = { getUsers, getUserById, createUser, loginUser ,resetPassword};