
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/user'); 

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/mybookstore';

// Demo admin account. Override with environment variables for anything beyond local testing.
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin@bookstore.test';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'admin123';
const ADMIN_NAME = process.env.ADMIN_NAME || 'Admin';

function seedAdmin() {
  mongoose.connect(MONGO_URI)
    .then(() => {
      console.log('Seed script connected to the database...');

      return User.findOne({ email: ADMIN_EMAIL });
    })
    .then(user => {
      if (user) {
        console.log('Admin user already exists. No action taken.');
        return null;
      }

      console.log('Admin user not found. Creating a new one...');
      return bcrypt.hash(ADMIN_PASSWORD, 12) 
        .then(hashedPassword => {
          const adminUser = new User({
            name: ADMIN_NAME,
            email: ADMIN_EMAIL,
            password: hashedPassword,
            role: 'admin' 
          });
          
          return adminUser.save();
        });
    })
    .then(result => {
      if (result) {
        console.log('Admin user created successfully!');
      }
    })
    .catch(err => {
      console.error('An error occurred in the seed script:', err);
    })
    .finally(() => {
      console.log('Seed script finished. Closing database connection.');
      mongoose.disconnect();
    });
}

seedAdmin();