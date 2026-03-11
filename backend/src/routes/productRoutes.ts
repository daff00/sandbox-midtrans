// Import the express router to create modular route handlers
import { Router } from 'express';
// Import our Product model to fetch data from MongoDB
import Product from '../models/Product';

// Initialize the router
const router = Router();

// Create a GET route at '/' (which will map to '/api/products' later)
router.get('/', async (req, res) => {
  try {
    // Use the Product model to find all products in the database
    const products = await Product.find();
    // Send the found products back to the client as a JSON response
    res.json(products);
  } catch (error) {
    // If there's an error, log it and send a 500 (Internal Server Error) response
    console.error('Error fetching products:', error);
    res.status(500).json({ message: 'Server Error' });
  }
});

// Export the router so we can use it in server.ts
export default router;