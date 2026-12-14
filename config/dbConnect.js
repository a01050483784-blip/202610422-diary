const mongoose = require("mongoose");

let isConnected = false;

const dbConnect = async () => {
  if (isConnected) return;
  if (!process.env.MONGODB_URI) {
    throw new Error("MONGODB_URI가 없습니다.");
  }
  const db = await mongoose.connect(process.env.MONGODB_URI);
  isConnected = db.connections[0].readyState === 1;
};

module.exports = dbConnect;