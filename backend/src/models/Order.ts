import mongoose from 'mongoose';

// Define a TypeScript interface to describe the shape of an Order document
export interface IOrder extends mongoose.Document {
  orderId: string;
  grossAmount: number;
  status: string;
  customerName: string;
  customerEmail: string;
}

// Create a new mongoose Schema to define how Orders are stored in the database
const orderSchema = new mongoose.Schema({
  orderId: {
    type: String,
    required: true,
    unique: true,
  },
  grossAmount: {
    type: Number,
    required: true,
  },
  status: {
    type: String,
    default: 'pending',
  },
  customerName: {
    type: String,
    required: true,
  },
  customerEmail: {
    type: String,
    required: true,
  },
}, {
  timestamps: true 
});

// Create and export the Order model using the interface and schema
export default mongoose.model<IOrder>('Order', orderSchema);