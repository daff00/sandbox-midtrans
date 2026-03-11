// Import the express router
import { Router } from 'express';
// Import our snap client from the config file
import { snap } from '../config/midtrans';
// Import the Order model to save transaction details
import Order from '../models/Order';

// Initialize the router
const router = Router();

// Create a POST route to handle creating a new transaction
router.post('/create-transaction', async (req, res) => {
  try {
    // Destructure the data sent from the frontend request body
    // We expect an item (the product) and customer details
    const { item, customerName, customerEmail } = req.body;

    // Generate a unique Order ID using the current timestamp
    // Midtrans requires every transaction to have a unique ID
    const orderId = `ORDER-${Date.now()}`;

    // 1. Save the initial order to our MongoDB database with a 'pending' status
    const newOrder = new Order({
      orderId: orderId,
      grossAmount: item.price,
      customerName: customerName,
      customerEmail: customerEmail,
      status: 'pending' // It starts as pending until they pay
    });
    // Save the document to the database
    await newOrder.save();

    // 2. Prepare the parameters that Midtrans Snap API requires
    const parameter = {
      // Transaction details: the unique order ID and the total amount
      transaction_details: {
        order_id: orderId,
        gross_amount: item.price
      },
      // Item details: what the user is actually buying
      item_details: [{
        id: item._id, // The MongoDB ID of the product
        price: item.price,
        quantity: 1,
        name: item.name
      }],
      // Customer details: for receipts and tracking
      customer_details: {
        first_name: customerName,
        email: customerEmail
      }
    };

    // 3. Ask Midtrans to create a transaction using our parameters
    const transaction = await snap.createTransaction(parameter);

    // 4. Midtrans returns a token. We send this token back to the frontend!
    // The frontend will use this token to display the payment popup.
    res.json({ token: transaction.token });

  } catch (error) {
    // If anything goes wrong, log the error and return a 500 status
    console.error('Error creating transaction:', error);
    res.status(500).json({ message: 'Failed to create transaction' });
  }
});

// Export the router
export default router;