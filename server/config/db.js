import mongoose from 'mongoose'

const RETRY_DELAY_MS = 5000

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 10000,
    })
    console.log(`MongoDB connected: ${conn.connection.host}`)
  } catch (error) {
    console.error(`MongoDB Error: ${error.message}`)
    // Keep the server up so requests get a real error instead of hanging
    setTimeout(connectDB, RETRY_DELAY_MS)
  }
}

export default connectDB