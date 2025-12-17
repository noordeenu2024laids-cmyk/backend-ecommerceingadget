require('dotenv').config()
const mongoose = require('mongoose')

const testConnection = async () => {
  try {
    console.log('Testing MongoDB connection...')
    console.log('URI:', process.env.MONGODB_URI)
    
    await mongoose.connect(process.env.MONGODB_URI)
    console.log('✅ Connection successful!')
    
    // Test creating a simple document
    const TestSchema = new mongoose.Schema({ test: String })
    const TestModel = mongoose.model('Test', TestSchema)
    
    const testDoc = new TestModel({ test: 'Hello MongoDB!' })
    await testDoc.save()
    console.log('✅ Test document saved:', testDoc._id)
    
    // Clean up
    await TestModel.deleteOne({ _id: testDoc._id })
    console.log('✅ Test document deleted')
    
    await mongoose.disconnect()
    console.log('✅ Connection closed')
    
  } catch (error) {
    console.error('❌ Connection failed:', error.message)
  }
}

testConnection()