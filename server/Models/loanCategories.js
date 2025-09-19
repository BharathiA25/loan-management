const mongoose = require('mongoose');

const loanCategorySchema = new mongoose.Schema({
    loanName: {
        type: String,
        unique: true,
        required: true,       
        trim: true
    },
    loanRate: {
        type: Number,
        required: true        
    },
    loanImage: {
        type: String,         
        default: ""           
    },
    description: {
        type: String,         
        default: ""
    }
}, { timestamps: true });      
module.exports = mongoose.model("LoanCategory", loanCategorySchema);
