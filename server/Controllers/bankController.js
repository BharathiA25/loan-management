const BankDetails = require('../Models/bankModels');

// ✅ Create new loan category
const createNewBank = async (req, res) => {
  try {
    const { bankName, bankDescription, loanCategories } = req.body;
    const bankImage = req.file ? req.file.filename : null;

    const newBank = new BankDetails({
      bankName,
      bankImage,
      bankDescription,
      loanCategories // ✅ store linked categories
    });

    await newBank.save();
    res.status(201).json({ message: "New Bank was created", bank: newBank });
  } catch (error) {
    res.status(500).json({ message: "Error creating Bank", error: error.message });
  }
};



// ✅ Delete Bank by ID
const deleteBank = async (req, res) => {
    try {
        const { id } = req.params;

        const deleted = await BankDetails.findByIdAndDelete(id);
        if (!deleted) {
            return res.status(404).json({ message: "Bank not found" });
        }

        res.json({ message: "Bank deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Error deleting Bank", error: error.message });
    }
};

// ✅ Edit Bank
const editBank = async (req, res) => {
  try {
    const { id } = req.params;
    const { bankName, bankDescription } = req.body;

    // If a new file is uploaded
    const bankImage = req.file ? req.file.filename : undefined;

    // Build update data dynamically (only set provided fields)
    const updateData = {};
    if (bankName) updateData.bankName = bankName;
    if (bankDescription) updateData.bankDescription = bankDescription;
    if (bankImage) updateData.bankImage = bankImage;

    const updated = await BankDetails.findByIdAndUpdate(
      id,
      updateData,
      { new: true, runValidators: true }
    );

    if (!updated) {
      return res.status(404).json({ message: "Bank not found" });
    }

    res.json({ message: "✅ Bank updated successfully", bank: updated });
  } catch (error) {
    res.status(500).json({ message: "Error updating Bank", error: error.message });
  }
};

// ✅ Get all Banks with loan categories
const getAllBanks = async (req, res) => {
  try {
    const banks = await BankDetails.find()
      .populate("loanCategories", "loanName loanRate description loanImage");

    res.json(banks);
  } catch (error) {
    res.status(500).json({ message: "Error fetching banks", error: error.message });
  }
};


module.exports = { createNewBank, deleteBank, editBank, getAllBanks };

