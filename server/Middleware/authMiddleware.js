const jwt = require('jsonwebtoken');

const authMiddleware =(req, res, next)=>{
    const authHeader = req.headers["authorization"];

    if(!authHeader || !authHeader.startsWith("Bearer")){
        return res.status(401).json({ message: "No token provided" });
    }

    const token = authHeader.split(" ")[1];

    try {
    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // Add user data to request object
    next(); // Continue to controller
  } catch (error) {
    return res.status(403).json({ message: "Invalid or expired token" });
  }
};

// ✅ Role check middleware
const authorizeRoles = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ message: "Access denied: insufficient permissions" });
    }
    next();
  };
};
module.exports = {authMiddleware, authorizeRoles};