require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const authRoutes = require("./routes/auth");
const loanRoutes = require("./routes/loans");
const notificationRoutes = require("./routes/notifications");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/loans", loanRoutes);
app.use("/api/notifications", notificationRoutes);

app.get("/", (req, res) => res.send("Node Backend Running"));

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/credit-scoring";

const User = require("./models/User");
const bcrypt = require("bcrypt");

mongoose
  .connect(MONGO_URI)
  .then(async () => {
    console.log("MongoDB Connected");
    
    // Seed Demo Admin
    const adminExists = await User.findOne({ email: "admin@bank.com" });
    if (!adminExists) {
      const hashedPassword = await bcrypt.hash("admin123", 10);
      await new User({ name: "Demo Admin", email: "admin@bank.com", password: hashedPassword, role: "admin" }).save();
      console.log("Demo admin created (admin@bank.com / admin123)");
    }

    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch((err) => console.log("MongoDB Connection Error: ", err));
