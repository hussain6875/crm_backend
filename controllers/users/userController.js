const userService = require("../../services/users/userService");
const {
  authenticateUser,
  createJwtToken,
  isValidEmail,
} = require("../../services/authService");
const {sendResetEmail}=require('../../services/emailService');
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
    // Extract user fields from req.body

    const {
      firstName,
      lastName,
      email,
      password,
      phone: phoneNumber,
      industry: industryType,
      country,
    } = req.body;
    //firstname+lastName
    const userName = `${firstName}${lastName}`;
    // Prepare userData and userDetailsData
    const userData = { userName, email, password };
    const userDetailsData = { phoneNumber, industryType, country };

    // Call the service
    const result = await userService.createUser(userData, userDetailsData);

    res.status(201).json(result);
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

// POST /api/users/reset-password - For reseting the password for an existing customer
const resetPassword = async (req, res) => {
  const { email, newPassword } = req.body;
  if (!email || !newPassword) {
    return res.status(400).json({ message: "Email and password is required" });
  }
  try {
    const user = await isValidEmail(email);
    if (!user) {
      return res.status(401).json({ message: "Invalid email.." });
    }
    // Update exisiting pasword with a new one...
    const updatedUser = await userService.updatePassword(email, newPassword);
    res.status(200).json({message:"Password is updated"});
  } catch (err) {
    res.status(500).json({ message: "Error while resetting the password." });
  }
};
//validating email in forget password 
const validateEmail = async (req, res) => {
  const { email } = req.body.email;
  if (!email) {
    return res.status(400).json({ message: "Email is required" });
  }
  try {
    const user = await isValidEmail(email);
    if (!user) {
      return res.status(401).json({ message: "Invalid email.." });
    } else {
      const resetLink = `http://localhost:3000/reset-password?email=${email}`;
      sendResetEmail(email,resetLink);
      console.log("email has been sent");
      return res.status(200).json({ message: "Existing user with a valid email Id" });
    }
  } catch (err) {
    res.status(500).json({ message: "Error while validating the email." });
  }
};

// GET /api/users/profile - Fetch current user's profile
const getProfile = async (req, res) => {
  try {
    console.log("from user controller getProfile method");
    // The JWT middleware should have set req.user
    const userId = req.user.userId;
    console.log("userId set by jwthandler",userId);
    if (!userId) {
      return res.status(401).json({ message: "Unauthorized" });
    }
    // Use userService to fetch user profile
    const userProfile = await userService.getUserById(userId);
    console.log("userProfile return by fetching token",userProfile);
    if (!userProfile) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json({ user: userProfile });
  } catch (err) {
    res.status(500).json({ message: "Error fetching profile" });
  }
};

module.exports = {
  getUsers,
  getUserById,
  createUser,
  loginUser,
  resetPassword,
  validateEmail,
  getProfile,
};
