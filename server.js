// Import the Express framework
import express from 'express';
// Import the dotenv package
import dotenv from 'dotenv';
// Import the function to connect to MongoDB 
import connectDB from './config/db.js';
// Import the itemRoutes which handles the routing logic 
import itemRoutes from './routes/itemRoutes.js';

// Load environment variables from .env file into process.env
dotenv.config();
// Create an instance of the Express app
const app = express();
// Define the port number
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// Connect to DB
connectDB();

// Routes
app.use('/api/items', itemRoutes);

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
