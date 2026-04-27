const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const conn = await mongoose.connect('mongodb://localhost:27017/ca3');
    console.log(`MongoDB Connected`);

  } catch (error) {
    
    console.error("Database connection failed:", error);
    
    process.exit(1);
  
}
};

module.exports = connectDB;