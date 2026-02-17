// database setup
const mongoose = require("mongoose");

const connectDB = async () => {
  await mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {
      console.log("database connected successfully");
    })
    .catch((err) => {
      console.log("database connecting issue", err);
    });
};

module.exports = connectDB;
