import mongoose from "mongoose";

export interface IProduct extends mongoose.Document {
    name: string;
    price: number;
    imageUrl: string;
}

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    price: {
        type: Number,
        required: true,
    },
    imageUrl: {
        type: String,
        required: true,
    },
});

export default mongoose.model<IProduct>('Product', productSchema);