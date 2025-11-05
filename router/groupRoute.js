const express = require('express');
const taskController = require('../controller/taskController');
const authController = require('../controller/authController'); 
const groupController = require('../controller/groupController');   
const router = express.Router();

router.use(authController.protect); 
router
  .route('/')
  .post(groupController.createGroup)
    

  module.exports = router;