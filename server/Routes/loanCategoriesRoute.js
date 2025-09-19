const express = require('express')
 const {createNewLoan, getAllLoans,deleteLoan, editLoan}= require('../Controllers/loanCategoriesControlles')
 const upload = require('../Middleware/upload')
 const router = express.Router()

 // Admin routes
router.post('/admin/categories', upload.single("loanImage") ,createNewLoan);      // create
router.get('/allloans',getAllLoans)
router.delete('/admin/categories/:id', deleteLoan);   // delete
router.put('/admin/categories/:id',upload.single("loanImage"), editLoan);        // update

module.exports = router;