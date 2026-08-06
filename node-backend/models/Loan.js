const mongoose = require("mongoose");

const loanSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  personalDetails: { type: Object, required: true },
  employmentDetails: { type: Object, required: true },
  loanDetails: { type: Object, required: true },
  predictionResult: {
    prediction: Number,
    probability: Number,
    riskLevel: String,
    shapValues: Object
  },
  status: { type: String, enum: ["Pending", "Approved", "Rejected", "Under Review", "Documents Required"], default: "Pending" },
  rejectionReason: { type: String },
  rejectionMessage: { type: String },
  approvalDetails: {
    sanctionedAmount: Number,
    interestRate: Number,
    tenureMonths: Number,
    emi: Number,
  },
  amortizationSchedule: { type: Array, default: [] },
  documents: { type: Array, default: [] }, // simulate document paths or identifiers
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Loan", loanSchema);
