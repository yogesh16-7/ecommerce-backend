const mongoose = require('mongoose');
const { User } = require('./models/user');
const bcrypt = require('bcryptjs');
require('dotenv/config');

async function createAdmin() {
  try {
    await mongoose.connect(process.env.CONNECTION_STRING, { dbName: 'eshop-database' });
    console.log('Connected to database');

    const existingAdmin = await User.findOne({ email: 'admin@example.com' });
    if (existingAdmin) {
      console.log('Admin user already exists');
      process.exit(0);
    }

    const user = new User({
      name: 'Admin',
      email: 'admin@example.com',
      passwordHash: bcrypt.hashSync('admin123', 10),
      phone: '1234567890',
      isAdmin: true
    });
    await user.save();
    console.log('Admin user created: admin@example.com / admin123');
  } catch (error) {
    console.error('Error:', error);
  } finally {
    process.exit(0);
  }
}

createAdmin();