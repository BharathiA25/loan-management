const mongoose = require('mongoose');


const loanAppliesSchema = mongoose.Schema({
    userName :{type : mongoose.Schema.Types.ObjectId , required : true, ref : "User" },
    userBank :{type : mongoose.Schema.Types.ObjectId, required: true, ref : "Banks"},
    userLoanCategories :{type : mongoose.Schema.Types.ObjectId  , required : true, ref : "LoanCategory" },
    loanStatus : {type:String, enum : ["Approved","Pending","Rejected" ], default:"Pending"}
},{timestamps : true})

module.exports = mongoose.model("LoanApplication",loanAppliesSchema)