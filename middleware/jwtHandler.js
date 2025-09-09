const { verifyJwtToken } = require('../services/authService');
const userRep = require('../repositories/users/userRepository');

// Middleware to check JWT token validity and attach userId to request
const jwtHandler = async (req, res, next) => {
    let token = req.headers['authorization'];
    if (token && token.startsWith('Bearer ')) {
        token = token.split(' ')[1];
          if (!token) return res.status(401).json({ message: 'No token provided' });

        try {
            const result = verifyJwtToken(token);
       
            if (!result || !result.userId) throw new Error('Invalid token');
            req.user = {userId:result.userId};
            console.log("from jwtHandler before calling next()");
            next();
        } catch (error) {
            res.status(401).json({ message: 'Invalid token' });
        }
    } else {
        res.status(401).json({ message: 'No token is provided' });
    }
};

// Middleware to check user roles
const verifyRoles = (roles) => {
    return async (req, res, next) => {
        try {
            const userRoles = await userRep.getUserRolesbyId(req.userId);
            let hasRole = false;
            for (let userRole of userRoles) {
                if (roles.includes(userRole.name)) {
                    hasRole = true;
                    break;
                }
            }
            if (hasRole) {
                return next();
            } else {
                return res.status(403).json({ message: 'No access is granted...' });
            }
        } catch (error) {
            return res.status(500).json({ message: error.message });
        }
    };
};

module.exports = { jwtHandler, verifyRoles };
