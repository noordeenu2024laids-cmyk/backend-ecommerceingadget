require('dotenv').config()
const mongoose = require('mongoose')
const Order = require('../models/Order')
const User = require('../models/User')
const Product = require('../models/Product')

const createSampleOrders = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI)
    console.log('✅ Connected to MongoDB Atlas')

    // Get user and products
    const user = await User.findOne({ email: 'user@electrogadget.com' })
    const products = await Product.find().limit(2)

    if (user && products.length > 0) {
      const sampleOrders = [
        {
          orderId: 'ORD' + Date.now() + 'A1',
          user: user._id,
          items: [{
            product: products[0]._id,
            quantity: 1,
            price: products[0].price
          }],
          shippingAddress: {
            fullName: 'John Doe',
            address: '123 Main St',
            city: 'Mumbai',
            state: 'Maharashtra',
            zipCode: '400001',
            country: 'India'
          },
          paymentMethod: 'card',
          total: products[0].price,
          status: 'delivered'
        },
        {
          orderId: 'ORD' + Date.now() + 'B2',
          user: user._id,
          items: [{
            product: products[1]._id,
            quantity: 2,
            price: products[1].price
          }],
          shippingAddress: {
            fullName: 'John Doe',
            address: '123 Main St',
            city: 'Mumbai',
            state: 'Maharashtra',
            zipCode: '400001',
            country: 'India'
          },
          paymentMethod: 'upi',
          total: products[1].price * 2,
          status: 'pending'
        }
      ]

      await Order.insertMany(sampleOrders)
      console.log('✅ Sample orders created')
    }

    console.log('🎉 Sample data complete!')
    await mongoose.disconnect()
  } catch (error) {
    console.error('❌ Error:', error.message)
  }
}

createSampleOrders()