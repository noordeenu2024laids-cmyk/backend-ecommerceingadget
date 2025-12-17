require('dotenv').config()
const mongoose = require('mongoose')
const User = require('../models/User')

const updateAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI)
    console.log('✅ Connected to MongoDB Atlas')

    // Delete old admin user
    await User.deleteOne({ email: 'admin@electrogadget.com' })
    console.log('🗑️ Removed old admin user')

    // Create new admin user
    const newAdmin = new User({
      name: 'Surya Sekar',
      email: 'suryasekar626@gmail.com',
      password: 'surya@123',
      role: 'admin'
    })

    await newAdmin.save()
    console.log('✅ New admin user created successfully!')
    console.log('📧 Email: suryasekar626@gmail.com')
    console.log('🔑 Password: surya@123')

    await mongoose.disconnect()
  } catch (error) {
    console.error('❌ Error:', error.message)
  }
}

updateAdmin()