// mongoose library to interact with MongoDB in Node.js
import mongoose from 'mongoose';

// asynchronous function to connect to the MongoDB database
const connectDB = async () => {
  try {
    // Try to establish a connection to MongoDB
    await mongoose.connect(process.env.MONGO_URI);
    // If the connection is successful, log a success message to the console
    console.log('MongoDB connected successfully');
  } catch (error) {
    // If the connection fails, log the error message
    console.error('MongoDB connection failed:', error);
    // Exit the process with a failure code
    process.exit(1);
  }
};
// Export the connectDB function so it can be used in other
export default connectDB;

