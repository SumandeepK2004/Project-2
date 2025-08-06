// Import the Express framework
import express from 'express';
// Import the Item model
import Item from '../models/Item.js';

// Create a new router instance from Express to define routes
const router = express.Router();

// Create item (POST)
router.post('/', async (req, res) => {
  try {
    // Destructure item details from the request body
    const { name, type, price, quantity, inStock } = req.body;

    // Create a new Item instance with the received data
    const newItem = new Item({ name, type, price, quantity, inStock });
    // Save the new item to the MongoDB database
    await newItem.save();

    // Respond with success status and the created item
    res.status(201).json({ message: 'Item created', item: newItem });
  } catch (error) {
    // If there's an error, respond with a 400 status and the error messag
    res.status(400).json({ message: 'Error creating item', error });
  }
});
// Export the router
export default router;

