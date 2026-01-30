import mongoose from 'mongoose'
import dotenv from 'dotenv'

dotenv.config()

async function testConnection() {
  try {
    console.log('🔄 Testing MongoDB Atlas connection...')
    console.log('📍 Connection String:', process.env.MONGODB_URI?.replace(/:([^:@]{4})[^:@]*@/, ':****@'))

    await mongoose.connect(process.env.MONGODB_URI!, {
      serverSelectionTimeoutMS: 5000,
      connectTimeoutMS: 10000,
    })

    console.log('✅ MongoDB Atlas connected successfully!')
    console.log('📊 Database:', mongoose.connection.db.databaseName)
    console.log('🌐 Host:', mongoose.connection.host)
    console.log('🔗 Connection State:', mongoose.connection.readyState)

    // Test collections
    const collections = await mongoose.connection.db.listCollections().toArray()
    console.log('📋 Available collections:', collections.map(c => c.name))

    await mongoose.disconnect()
    console.log('🔌 Connection closed successfully')

  } catch (error: any) {
    console.error('❌ MongoDB connection failed!')
    console.error('🔍 Error Type:', error.name)
    console.error('📝 Error Message:', error.message)

    if (error.message.includes('authentication failed')) {
      console.log('\n💡 Possible Solutions:')
      console.log('1. Check your MongoDB Atlas username and password')
      console.log('2. Ensure the database user has read/write permissions')
      console.log('3. Verify the password is URL encoded (%40 for @)')
    } else if (error.message.includes('getaddrinfo ENOTFOUND')) {
      console.log('\n💡 Possible Solutions:')
      console.log('1. Check your internet connection')
      console.log('2. Verify the cluster URL is correct')
      console.log('3. Ensure MongoDB Atlas cluster is not paused')
    } else if (error.message.includes('connection timed out')) {
      console.log('\n💡 Possible Solutions:')
      console.log('1. Check Network Access in MongoDB Atlas (allow 0.0.0.0/0)')
      console.log('2. Verify your IP is whitelisted')
      console.log('3. Check if MongoDB Atlas cluster is running')
    }

    process.exit(1)
  }
}

testConnection()