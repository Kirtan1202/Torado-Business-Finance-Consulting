const jwt = require("jsonwebtoken");

const getJwtSecret = () => process.env.JWT_SECRET || "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiI2OWMyMzY2MWU2ZWEzMzYyNTdmYzdhYWUiLCJlbWFpbCI6ImFkbWluQHRvcmFkby5jb20iLCJyb2xlIjoic3VwZXItYWRtaW4iLCJpYXQiOjE3NzQ1MDQ3MzAsImV4cCI6MTc3NTEwOTUzMH0.yPUamdRqOZ1kov38gkK35ZP5yNXi7qn8rVxsw-fCRMw";

const generateToken = (adminUser) =>
  jwt.sign(
    {
      sub: adminUser._id.toString(),
      email: adminUser.email,
      role: adminUser.role,
    },
    getJwtSecret(),
    {
      expiresIn: process.env.JWT_EXPIRES_IN || "7d",
    }
  );

module.exports = generateToken;
