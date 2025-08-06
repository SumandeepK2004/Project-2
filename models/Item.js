// Import the Mongoose library
import mongoose from 'mongoose';

// Define a schema for the Item collection using Mongoose
const itemSchema = new mongoose.Schema({
  // Name of the item
  name: { type: String, required: true },
  // Type or category of the item
  type: { type: String, required: true },
  // Price of the item
  price: { type: Number, required: true },
  // Quantity available
  quantity: { type: Number, required: true },
  // Whether the item is in stock 
  inStock: { type: Boolean, default: true },
});

// This will create a MongoDB collection called 'items'
const Item = mongoose.model('Item', itemSchema);
// Export the model
export default Item;

