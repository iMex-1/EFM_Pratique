const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  userId: { type: String },
  products: { type: Array },
  status: { type: String, default: "pending" },
  date: { type: date, default: Date.now },
});

exports.module = mongoose.createSchema(orderSchema);
