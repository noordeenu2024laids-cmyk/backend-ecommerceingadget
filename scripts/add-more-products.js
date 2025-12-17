require('dotenv').config()
const mongoose = require('mongoose')
const Product = require('../models/Product')

const addMoreProducts = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI)
    console.log('✅ Connected to MongoDB Atlas')

    const products = [
      {
        name: 'Wireless Headphones',
        description: 'Premium noise-cancelling headphones with 30-hour battery life',
        price: 24999,
        originalPrice: 29999,
        category: 'Audio',
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop',
        stock: 50,
        isOnSale: true,
        discount: 17
      },
      {
        name: 'Smart Watch',
        description: 'Track your fitness and health with advanced sensors',
        price: 32999,
        category: 'Wearables',
        image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop',
        stock: 30,
        isOnSale: false
      },
      {
        name: 'Laptop Pro',
        description: 'Powerful performance for professionals with latest processors',
        price: 109999,
        category: 'Computers',
        image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500&h=500&fit=crop',
        stock: 15,
        isOnSale: false
      },
      {
        name: 'Smartphone',
        description: 'Latest flagship smartphone with advanced camera system',
        price: 74999,
        originalPrice: 84999,
        category: 'Mobile',
        image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&h=500&fit=crop',
        stock: 25,
        isOnSale: true,
        discount: 12
      },
      {
        name: 'Tablet',
        description: 'Perfect for work and entertainment with stunning display',
        price: 49999,
        category: 'Tablets',
        image: 'https://images.unsplash.com/photo-1561154464-82e9adf32764?w=500&h=500&fit=crop',
        stock: 20,
        isOnSale: false
      },
      {
        name: 'Camera',
        description: 'Capture stunning moments with professional quality',
        price: 66999,
        category: 'Photography',
        image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=500&h=500&fit=crop',
        stock: 12,
        isOnSale: false
      },
      {
        name: 'Gaming Console',
        description: 'Next-gen gaming experience with 4K graphics',
        price: 41999,
        category: 'Gaming',
        image: 'https://images.unsplash.com/photo-1486401899868-0e435ed85128?w=500&h=500&fit=crop',
        stock: 18,
        isOnSale: false
      },
      {
        name: 'Drone',
        description: 'Aerial photography made easy with intelligent flight modes',
        price: 58999,
        originalPrice: 69999,
        category: 'Drones',
        image: 'https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=500&h=500&fit=crop',
        stock: 8,
        isOnSale: true,
        discount: 16
      },
      {
        name: 'Keyboard',
        description: 'Mechanical gaming keyboard with RGB backlighting',
        price: 8999,
        category: 'Accessories',
        image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500&h=500&fit=crop',
        stock: 40,
        isOnSale: false
      },
      {
        name: 'Monitor',
        description: '4K Ultra HD display with HDR support',
        price: 29999,
        category: 'Displays',
        image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500&h=500&fit=crop',
        stock: 22,
        isOnSale: false
      },
      {
        name: 'Earbuds',
        description: 'True wireless earbuds with active noise cancellation',
        price: 12999,
        originalPrice: 15999,
        category: 'Audio',
        image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500&h=500&fit=crop',
        stock: 35,
        isOnSale: true,
        discount: 19
      },
      {
        name: 'Webcam',
        description: 'HD video conferencing with auto-focus technology',
        price: 6999,
        category: 'Accessories',
        image: 'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=500&h=500&fit=crop',
        stock: 28,
        isOnSale: false
      },
      {
        name: 'Bluetooth Speaker',
        description: 'Portable speaker with 360-degree sound',
        price: 4999,
        originalPrice: 8999,
        category: 'Audio',
        image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500&h=500&fit=crop',
        stock: 45,
        isOnSale: true,
        discount: 44
      },
      {
        name: 'Wireless Mouse',
        description: 'Ergonomic wireless mouse with precision tracking',
        price: 1499,
        originalPrice: 2999,
        category: 'Accessories',
        image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500&h=500&fit=crop',
        stock: 60,
        isOnSale: true,
        discount: 50
      },
      {
        name: 'Power Bank',
        description: 'High-capacity portable charger with fast charging',
        price: 1999,
        originalPrice: 3999,
        category: 'Accessories',
        image: 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=500&h=500&fit=crop',
        stock: 80,
        isOnSale: true,
        discount: 50
      }
    ]

    // Clear existing products
    await Product.deleteMany({})
    console.log('🗑️ Cleared existing products')

    // Add new products
    await Product.insertMany(products)
    console.log('✅ Added 15 products to database')

    console.log('🎉 Product database updated successfully!')
    await mongoose.disconnect()
  } catch (error) {
    console.error('❌ Error:', error.message)
  }
}

addMoreProducts()