const LoanCategory = require('../Models/loanCategories');

// ✅ Create new loan category
const createNewLoan = async (req, res) => {
    try {
        const { loanName, loanRate, description } = req.body;

        // Multer will store file in req.file
        const loanImage = req.file ? req.file.filename : null;

        const newLoan = new LoanCategory({
            loanName,
            loanRate,
            loanImage, // save filename in DB
            description
        });

        await newLoan.save();
        res.status(201).json({ message: "Loan category created", loan: newLoan });
    } catch (error) {
        res.status(500).json({ message: "Error creating loan category", error: error.message });
    }
};


// ✅ Delete loan category by ID
const deleteLoan = async (req, res) => {
    try {
        const { id } = req.params;

        const deleted = await LoanCategory.findByIdAndDelete(id);
        if (!deleted) {
            return res.status(404).json({ message: "Loan category not found" });
        }

        res.json({ message: "Loan category deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Error deleting loan category", error: error.message });
    }
};
// gell all loan 
const getAllLoans = async (req, res) => {
    try {
        const allLoans = await LoanCategory.find();
        res.status(200).json(allLoans);
    } catch (error) {
        res.status(500).json({ message: "Error fetching loan categories", error: error.message });
    }
};

// ✅ Edit loan category
const editLoan = async (req, res) => {
  try {
    const { id } = req.params;
    const { loanName, loanRate, description } = req.body;

    // check for uploaded file
    const loanImage = req.file ? req.file.filename : undefined;

    // build update object dynamically
    const updateData = {};
    if (loanName) updateData.loanName = loanName;
    if (loanRate) updateData.loanRate = loanRate;
    if (description) updateData.description = description;
    if (loanImage) updateData.loanImage = loanImage;

    const updated = await LoanCategory.findByIdAndUpdate(
      id,
      updateData,
      { new: true, runValidators: true }
    );

    if (!updated) {
      return res.status(404).json({ message: "Loan category not found" });
    }

    res.json({ message: "Loan category updated", loan: updated });
  } catch (error) {
    res.status(500).json({
      message: "Error updating loan category",
      error: error.message,
    });
  }
};


module.exports = { createNewLoan, getAllLoans,deleteLoan, editLoan };
