import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const MONGO_URI = process.env.MONGO_URI;

console.log('Testing connection to:', MONGO_URI);

mongoose.connect(MONGO_URI)
  .then(() => {
    console.log('SUCCESS: Connected to MongoDB');
    process.exit(0);
  })
  .catch((error) => {
    console.error('ERROR: Failed to connect to MongoDB');
    console.error(error.message);
    process.exit(1);
  });
