require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const artistRoutes = require("./routes/artistRoutes");
const artworkRoutes = require("./routes/artworkRoutes");
const contactRoutes = require("./routes/contactRoute");
const authRoutes = require("./routes/authRoutes");
const exhibitionRoutes = require("./routes/exhibitionRoutes");


const app = express();
app.use(cors());
app.use(express.json({ limit: "5mb" }));

// connect to mongo
connectDB();

// routes mount karna 
app.use("/api/artists", artistRoutes);
app.use("/api/artworks", artworkRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/exhibitions", exhibitionRoutes);


// simple root
app.get("/", (req, res) => res.send("Art Gallery API is running"));

// start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));


// Yeh file Express server start karti hai. 
// Sabse pehle environment variables load hote hain. 
// Fir Express aur CORS ko enable kiya jata hai taaki frontend backend ko access kar sake. 
// express.json request body ko parse karta hai. connectDB MongoDB se connection establish karta hai. 
// Phir hum apne artists aur artworks ke routes mount karte hain. 
// Ek root endpoint diya hai jo check karta hai server chal raha hai. 
// Aur last me server given PORT par listen karta hai.
