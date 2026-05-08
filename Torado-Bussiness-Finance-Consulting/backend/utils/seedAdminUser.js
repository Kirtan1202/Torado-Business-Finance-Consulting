const AdminUser = require("../models/AdminUser");

const seedAdminUser = async () => {
  const email = (process.env.ADMIN_EMAIL || "admin@torado.com").trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD || "kirtan@1234";
  const name = process.env.ADMIN_NAME || "Super Admin";

  const existingAdmin = await AdminUser.findOne({ email });

  if (existingAdmin) {
    return existingAdmin;
  }

  return AdminUser.create({
    name,
    email,
    password,
    role: "super-admin",
  });
};

module.exports = seedAdminUser;
