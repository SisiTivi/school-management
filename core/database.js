// *************** IMPORT LIBRARY ***************
import mongoose from 'mongoose';

// *************** IMPORT MODULE ***************
import config from './config.js';

const { HOST, DB_NAME } = config;

async function ConnectToMongoDB() {
  try {
    await mongoose.connect(`mongodb://${HOST}/${DB_NAME}`, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('MongoDB connected');
  } catch (error) {
    console.error('Error connecting to MongoDB:', error);
  }
}

// *************** EXPORT MODULE ***************
export default ConnectToMongoDB;
