const mongoose = require('mongoose');

const bankSchema = new mongoose.Schema({
    bankName: {
        type: String,
        unique: true,
        required: true,       
        trim: true
    },
    bankImage: {
        type: String,         
        default: ""           
    },
    bankDescription: {
        type: String,         
        default: ""
    },
    loanCategories: [
    { type: mongoose.Schema.Types.ObjectId, ref: "LoanCategory" }
  ]
}, { timestamps: true });      
module.exports = mongoose.model("Banks", bankSchema);
