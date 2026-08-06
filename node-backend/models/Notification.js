const mongoose = require("mongoose");

const notificationSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  title: { type: String, required: true },
  message: { type: String, required: true },
  type: { type: String, default: "info", enum: ["success", "error", "info", "warning", "reminder", "recommendation"] },
  read: { type: Boolean, default: false },
  deleted: { type: Boolean, default: false },
  link: { type: String }, // e.g., '/history' or '/loan-details/123'
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Notification", notificationSchema);
