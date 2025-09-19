const LoanApplication = require('../Models/loanAppliesModel');

// Apply for Loan
const applyLoan = async (req, res) => {
  try {
    const { userId,bankId, loanId } = req.body;

    // check if user already has a loan that is Pending or Approved
    const existingLoan = await LoanApplication.findOne({
      userName: userId,
      loanStatus: { $in: ["Pending", "Approved"] }
    });

    if (existingLoan) {
      return res.status(400).json({
        message: "You already have an active loan. Complete or close it before applying again."
      });
    }

    // create new loan application
    const newLoan = new LoanApplication({
      userName: userId,
      userBank: bankId,
      userLoanCategories: loanId,
      loanStatus: "Pending"
    });

    await newLoan.save();

    res.status(201).json({
      message: "Loan application submitted successfully",
      loan: newLoan
    });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};


// Update Loan Status (Admin only)
const loanStatus = async (req, res) => {
  try {
    const { appId } = req.params;   // loan application id from URL
    const { status } = req.body;    // new status from request body

    // validate allowed statuses
    const allowedStatuses = ["Pending", "Approved", "Rejected", "Completed"];
    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({ message: "Invalid loan status" });
    }

    const updatedLoan = await LoanApplication.findByIdAndUpdate(
      appId,
      { loanStatus: status },
      { new: true }
    );

    if (!updatedLoan) {
      return res.status(404).json({ message: "Loan application not found" });
    }

    res.status(200).json({
      message: "Loan status updated successfully",
      loan: updatedLoan
    });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

// Get all loans for a specific user
const getUserLoans = async (req, res) => {
  try {
    const { userId } = req.params;

    const loans = await LoanApplication.find({ userName: userId })
      .populate("userName", "userName userAadhar userPhone")
      .populate("userBank", "bankName bankImage bankDescription")
      .populate("userLoanCategories", "loanName loanRate description loanImage");

    if (!loans || loans.length === 0) {
      return res.status(404).json({ message: "No loans found for this user" });
    }

    res.status(200).json({
      message: "User loans fetched successfully",
      loans,
    });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};
// Get all loans (admin only)
const getAllLoans = async (req, res) => {
  try {
    const loans = await LoanApplication.find()
      .populate("userName", "userName userAadhar userPhone")
      .populate("userBank", "bankName bankImage bankDescription")
      .populate("userLoanCategories", "loanName loanRate description loanImage");

    res.status(200).json({
      message: "All loans fetched successfully",
      loans,
    });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};


module.exports = { applyLoan, loanStatus, getUserLoans, getAllLoans };
