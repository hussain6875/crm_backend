// Authentication service for user login

const User = require('../models/Users');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

async function authenticateUser(email, password) {
    // Find user by email
     const user = await User.findOne({ where: { email } });   
      if (!user) return null;
    // Compare hashed password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return null;
    return user;
}

async function isValidEmail(email){
     // Find user by email
      try {
      const user = await User.findOne({ where: { email } });
    if (!user) return null;
    return user;
  } catch (err) {
    console.error("Error in isValidEmail:", err);
    return null;
  }

}

function hashPassword(password) {
    const salt = bcrypt.genSaltSync(10);
    return bcrypt.hashSync(password, salt);
}


function createJwtToken(payload, expiresIn = '1h') {
    const secret = process.env.JWT_SECRET || 'secret';
    return jwt.sign(payload, secret, { expiresIn });
}

function verifyJwtToken(token) {
    const secret = process.env.JWT_SECRET || 'secret';
    try {
        return jwt.verify(token, secret);
    } catch (err) {
        return null;
    }
}

module.exports = { authenticateUser, hashPassword, createJwtToken, verifyJwtToken,isValidEmail };
