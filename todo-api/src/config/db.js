const mongoose = require("mongoose");

// Verbindung zur MongoDB herstellen
const connectDB = async () => {
  try {
    // database verbindung mit .env
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB verbunden");
  } catch (error) {
    console.error("DB Verbindungsfehler:", error);
    process.exit(1);
  }
};

module.exports = connectDB;