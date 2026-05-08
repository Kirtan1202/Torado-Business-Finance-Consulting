const jwt = require("jsonwebtoken");
const AdminUser = require("../models/AdminUser");

const getJwtSecret = () => process.env.JWT_SECRET || "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiI2OWMyMzY2MWU2ZWEzMzYyNTdmYzdhYWUiLCJlbWFpbCI6ImFkbWluQHRvcmFkby5jb20iLCJyb2xlIjoic3VwZXItYWRtaW4iLCJpYXQiOjE3NzQ1MDQ3MzAsImV4cCI6MTc3NTEwOTUzMH0.yPUamdRqOZ1kov38gkK35ZP5yNXi7qn8rVxsw-fCRMw";

const protect = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization || "";
    const token = authHeader.startsWith("Bearer ") ? authHeader.split(" ")[1] : null;

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Authentication token is required",
      });
    }

    const decoded = jwt.verify(token, getJwtSecret());
    const adminUser = await AdminUser.findById(decoded.sub).select("-password");

    if (!adminUser || !adminUser.isActive) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized access",
      });
    }

    req.user = adminUser;
    return next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired token",
    });
  }
};

const authorize = (...roles) => (req, res, next) => {
  if (!req.user || !roles.includes(req.user.role)) {
    return res.status(403).json({
      success: false,
      message: "You do not have permission to perform this action",
    });
  }

  return next();
};

module.exports = {
  protect,
  authorize,
};
