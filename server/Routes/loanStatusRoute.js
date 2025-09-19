const express = require('express');
const {applyLoan , loanStatus, getUserLoans, getAllLoans} = require('../Controllers/loanApplication')
const {authMiddleware, authorizeRoles}= require('../Middleware/authMiddleware')

const router = express.Router();

// Apply for a loan
router.post('/apply', authMiddleware, authorizeRoles("user"), applyLoan);

// Update loan status (admin only)
router.put('/:appId/status', authMiddleware, authorizeRoles("admin"), loanStatus);

// Get all loans for a user
router.get('/user/:userId', authMiddleware, getUserLoans);

// Admin - Get all loan applications
router.get('/loans', authMiddleware, authorizeRoles("admin"), getAllLoans);
module.exports = router;