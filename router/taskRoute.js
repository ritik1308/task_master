const express = require('express');
const taskController = require('../controller/taskController');
const authController = require('../controller/authController');

const router = express.Router();

router.use(authController.protect);
router.patch('/taskAssignTo/:taskId',taskController.taskAssignToOther);

router
  .route('/')
  .post( authController.protect,taskController.createTask)
  .get(taskController.getAllTasks);

router
  .route('/:id')
  .get(taskController.getTask)
  .patch(taskController.updateTask)
  .delete(taskController.deleteTask);

router
  .route('/:id/status')
  .patch(taskController.updateStatus);

module.exports = router;