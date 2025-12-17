require('dotenv').config()
const mongoose = require('mongoose')
const User = require('../models/User')
const Product = require('../models/Product')
const { products, users } = require('../data/seedData')

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI)
    console.log('Connected to MongoDB')

    // Clear existing data
    await User.deleteMany({})
    await Product.deleteMany({})
    console.log('Cleared existing data')

    // Seed users
    await User.insertMany(users)
    console.log('Users seeded')

    // Seed products
    await Product.insertMany(products)
    console.log('Products seeded')

    console.log('Database seeded successfully!')
    process.exit(0)
  } catch (error) {
    console.error('Error seeding database:', error)
    process.exit(1)
  }
}

seedDatabase()