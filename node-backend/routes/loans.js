const express = require("express");
const router = express.Router();
const Loan = require("../models/Loan");
const Notification = require("../models/Notification");
const auth = require("../middleware/auth");

// Get all loans (Admin) or user's loans (Customer)
router.get("/", auth, async (req, res) => {
  try {
    const loans = req.user.role === "admin" 
      ? await Loan.find().populate("user", "name email").sort({ createdAt: -1 })
      : await Loan.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(loans);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create a new loan application
router.post("/", auth, async (req, res) => {
  try {
    const loan = new Loan({
      user: req.user._id,
      ...req.body
    });
    const savedLoan = await loan.save();

    // Notify customer
    await new Notification({
      user: req.user._id,
      title: "Loan Application Submitted",
      message: "Your loan application has been submitted and is under review.",
      type: "info"
    }).save();

    res.status(201).json(savedLoan);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update loan decision (Admin only)
router.put("/:id/decision", auth, async (req, res) => {
  if (req.user.role !== "admin") return res.status(403).json({ message: "Admin access required" });

  try {
    const { status, message, rejectionReason, approvalDetails, amortizationSchedule } = req.body;
    const loan = await Loan.findById(req.params.id);
    if (!loan) return res.status(404).json({ message: "Loan not found" });

    loan.status = status;
    loan.updatedAt = Date.now();
    
    if (status === "Rejected") {
      loan.rejectionReason = rejectionReason;
      loan.rejectionMessage = message;
    } else if (status === "Approved") {
      loan.approvalDetails = approvalDetails;
      loan.amortizationSchedule = amortizationSchedule;
    }

    await loan.save();

    // Notify customer
    await new Notification({
      user: loan.user,
      title: `Loan ${status}`,
      message: message || `Your loan application has been ${status.toLowerCase()}.`,
      type: status === "Approved" ? "success" : status === "Rejected" ? "error" : "info",
      link: `/history`
    }).save();

    res.json(loan);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
