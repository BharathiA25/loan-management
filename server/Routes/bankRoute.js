const express = require('express')
 const {createNewBank, deleteBank, editBank, getAllBanks}= require('../Controllers/bankController')
 const upload = require('../Middleware/upload')
 const router = express.Router()

 // Admin routes
router.post('/admin', upload.single("bankImage") ,createNewBank);      // create
router.delete('/admin/:id', deleteBank);   // delete
router.put('/admin/:id', upload.single("bankImage"), editBank);        // update
router.get('/all', getAllBanks);


module.exports = router;