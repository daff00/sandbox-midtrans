// Import mongoose so we can connect to the MongoDB database
import mongoose from 'mongoose';
// Import dotenv to read our MongoDB connection string from the .env file
import dotenv from 'dotenv';
// Import the Product model we just created to interact with the products collection
import Product from './models/Product';

// Initialize dotenv so it loads the variables from our .env file into process.env
dotenv.config();

// Create an array of dummy products to insert into our database
const products = [
  {
    // The name of the first product
    name: 'Mastering MERN Stack eBook',
    // The price in Indonesian Rupiah (IDR) - Let's say 150,000 IDR
    price: 150000,
    // A placeholder image URL for the product
    imageUrl: 'https://via.placeholder.com/300?text=MERN+eBook'
  },
  {
    // The name of the second product
    name: 'Advanced TypeScript Course',
    // The price in IDR - Let's say 250,000 IDR
    price: 250000,
    // A placeholder image URL for the product
    imageUrl: 'https://via.placeholder.com/300?text=TS+Course'
  },
  {
    // The name of the third product
    name: '1-on-1 Coding Mentorship',
    // The price in IDR - Let's say 500,000 IDR
    price: 500000,
    // A placeholder image URL for the product
    imageUrl: 'https://via.placeholder.com/300?text=Mentorship'
  }
];

// Define an asynchronous function to handle the database seeding process
const seedDatabase = async () => {
  try {
    // Retrieve the MongoDB connection string from our environment variables
    const mongoURI = process.env.MONGODB_URI as string;
    
    // Connect to the MongoDB database using the URI
    await mongoose.connect(mongoURI);
    // Log a success message once connected
    console.log('Connected to MongoDB for seeding...');

    // Delete all existing products in the database to prevent duplicates if we run this multiple times
    await Product.deleteMany();
    // Log a message indicating the database was cleared
    console.log('Cleared existing products.');

    // Insert our array of dummy products into the database using the Product model
    await Product.insertMany(products);
    // Log a success message indicating the products were added
    console.log('Successfully seeded database with dummy products!');

    // Close the database connection since we are done seeding
    mongoose.connection.close();
    // Exit the Node.js process successfully (status code 0)
    process.exit(0);
    
  } catch (error) {
    // If anything goes wrong, log the error to the console
    console.error('Error seeding database:', error);
    // Exit the Node.js process with an error code (status code 1)
    process.exit(1);
  }
};

// Execute the seedDatabase function we just defined
seedDatabase();