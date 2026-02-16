require("dotenv").config();  // loads your .env file
const mongoose = require("mongoose");

console.log("Connecting to MongoDB Atlas...");

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("Atlas DB Connected!"))
  .catch(err => console.error("DB Error:", err));
