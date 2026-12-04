const mongoose = require("mongoose");

const connectDB = async () => {
  const uri = process.env.MONGO_URI;
  if (!uri) {
    throw new Error("MONGO_URI is missing. Check backend/.env.");
  }
  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 7000 });
    console.log("MongoDB Connected");
  } catch (error) {
    throw new Error(`MongoDB connection failed: ${error.message}. Confirm MongoDB is running and MONGO_URI in backend/.env is correct.`);
  }
};

module.exports = connectDB;
