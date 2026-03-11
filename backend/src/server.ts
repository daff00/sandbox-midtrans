import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';

// Import our newly created route files
import productRoutes from './routes/productRoutes';
import paymentRoutes from './routes/paymentRoutes';

dotenv.config();

const app = express();
const PORT = 5001;

app.use(cors());
app.use(express.json());

const mongoURI = process.env.MONGODB_URI as string;

mongoose.connect(mongoURI)
  .then(() => console.log('Successfully connected to local MongoDB'))
  .catch((error) => console.error('Error connecting to MongoDB:', error));

// Tell the app to use productRoutes for any request starting with /api/products
app.use('/api/products', productRoutes);

// Tell the app to use paymentRoutes for any request starting with /api/payment
app.use('/api/payment', paymentRoutes);

app.get('/', (req, res) => {
  res.send('Midtrans Backend is running!');
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});