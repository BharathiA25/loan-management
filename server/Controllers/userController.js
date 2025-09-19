const User = require('../Models/userModel')
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken')
// create a new user

const registerUser = async(req, res)=>{
    try{
         const  {userName, userAadhar, userPhone, userPassword } = req.body;
         const existingUser = await User.findOne({userAadhar})
    if(existingUser){
             return res.status(400).json({message : "user is already exist"});
        }

const hashPassword = await bcrypt.hash(userPassword, 10);

const newUser = new User({
    userName,
    userAadhar,
    userPhone,
    userPassword : hashPassword,
    role : userAadhar === "9344540668855" ? "admin" : "user"
})

await newUser.save();
return res.status(201).json({   message: "User registered successfully",
  user: {
    id: newUser._id,
    userName: newUser.userName,
    userAadhar: newUser.userAadhar,
    userPhone: newUser.userPhone,
    role: newUser.role
  } });
} catch(error){
res.status(500).json({ message: "Server error", error: error.message });
}
}

const loginUser = async (req, res) => {
  try {
    const { userAadhar, userPassword } = req.body;

    // Use let so we can reassign
    let existingUser = await User.findOne({ userAadhar });

    // 👇 Auto-create admin if special Aadhaar and not already in DB
    if (!existingUser && userAadhar === "9344540668855") {
      const hashPassword = await bcrypt.hash(userPassword, 10);
      existingUser = await User.create({
        userName: "Admin",
        userAadhar,
        userPhone: "0000000000",
        userPassword: hashPassword,
        role: "admin",
      });
    }

    // If still not found
    if (!existingUser) {
      return res.status(400).json({ message: "User is not found" });
    }

    // Validate password
    const isPasswordValid = await bcrypt.compare(
      userPassword,
      existingUser.userPassword
    );
    if (!isPasswordValid) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    // Generate JWT
    const token = jwt.sign(
      { id: existingUser._id, aadhar: existingUser.userAadhar, role: existingUser.role },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    // Respond with token + user info (including role)
    return res.status(200).json({
      message: "Login successful",
      token,
      user: {
        _id: existingUser._id,
        userName: existingUser.userName,
        userAadhar: existingUser.userAadhar,
        userPhone: existingUser.userPhone,
        role: existingUser.role,
      },
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};


const getAllUser = async(req, res)=>{
  try{
    const users = await User.find().select("-userPassword");
    res.json(users)
  }catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
}

const deletedUser = async(req, res)=>{
  try{
    const {id} = req.params;
    const deleteUser = await User.findByIdAndDelete(id)
      if (!deleteUser) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({ message: "User deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

module.exports={registerUser, loginUser, getAllUser, deletedUser}
