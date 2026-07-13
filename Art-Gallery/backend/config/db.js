const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const uri = process.env.MONGO_URI || "mongodb://localhost:27017/artgallery";
    await mongoose.connect(uri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("MongoDB connected");
  } catch (err) {
    console.error("MongoDB connection error:", err.message);
    process.exit(1); // exit process if DB not available
  }
};

module.exports = connectDB;


// db.js file MongoDB se connection establish karne ke liye use hota hai.
// Isme mongoose import kiya gaya hai, fir connectDB naam ka async function 
// banaya hai jo pehle .env se MONGO_URI read karta hai. Agar environment 
// variable na ho to local database mongodb://localhost:27017/artgallery pe 
// connect karta hai. Connection successful ho jaye to log message aata hai, 
// aur agar error aaye to catch block me error print hoti hai aur server ko 
// exit kar dete hain. Is function ko export karke server.js me call kiya jata hai."
