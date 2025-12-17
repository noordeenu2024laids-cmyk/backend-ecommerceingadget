require('dotenv').config()
const mongoose = require('mongoose')
const User = require('../models/User')
const Product = require('../models/Product')

const createAdminAndData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI)
    console.log('✅ Connected to MongoDB Atlas')

    // Create admin user
    const adminExists = await User.findOne({ email: 'admin@electrogadget.com' })
    if (!adminExists) {
      const admin = new User({
        name: 'Admin User',
        email: 'admin@electrogadget.com',
        password: 'Admin@123',
        role: 'admin'
      })
      await admin.save()
      console.log('✅ Admin user created')
    } else {
      console.log('ℹ️ Admin user already exists')
    }

    // Create sample products if none exist
    const productCount = await Product.countDocuments()
    if (productCount === 0) {
      const sampleProducts = [
        {
          name: "iPhone 15 Pro",
          description: "Latest iPhone with A17 Pro chip",
          price: 99999,
          category: "Smartphones",
          image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&h=400&fit=crop",
          stock: 50
        },
        {
          name: "MacBook Pro M3",
          description: "Professional laptop with M3 chip",
          price: 199999,
          category: "Laptops",
          image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=400&fit=crop",
          stock: 25
        },
        {
          name: "AirPods Pro",
          description: "Wireless earbuds with noise cancellation",
          price: 24999,
          category: "Audio",
          image: "https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=400&h=400&fit=crop",
          stock: 60
        }
      ]
      
      await Product.insertMany(sampleProducts)
      console.log('✅ Sample products created')
    }

    console.log('🎉 Database setup complete!')
    console.log('Admin Login: admin@electrogadget.com / Admin@123')
    
    await mongoose.disconnect()
  } catch (error) {
    console.error('❌ Error:', error.message)
  }
}

createAdminAndData()