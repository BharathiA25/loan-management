const mongoose = require('mongoose');
require('dotenv').config()
const express =require('express');
const app = express()
const cors = require('cors')
const path = require('path')
const userRoute = require('./Routes/userRoute')
const loanCategoriesRoute = require('./Routes/loanCategoriesRoute')
const bankRoute = require('./Routes/bankRoute')
const loanStatus = require('./Routes/loanStatusRoute');
const upload = require('./Middleware/upload');

app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.use(cors());
app.use('/api/users', userRoute);
app.use('/api/categories',loanCategoriesRoute);
app.use('/api/bank',bankRoute)
app.use('/api/loanstatus',loanStatus)
const PORT = process.env.PORT;
const MONGO_URI = process.env.MONGO_URI;

mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log("✅ MongoDB connected"))
  .catch(err => console.error("❌ MongoDB connection error:", err));

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});