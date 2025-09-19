const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    userName : {type : String, required : true},
    userAadhar : {type : String, required : true, unique :true},
    userPhone : {type : String, required : true, unique: true},
    userPassword : {type : String, required : true},
    role: { type: String, enum: ["user", "admin"], default: "user" }
})


module.exports = mongoose.model('User', userSchema);