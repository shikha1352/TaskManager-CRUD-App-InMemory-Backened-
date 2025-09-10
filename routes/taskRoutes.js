const express = require('express');
const router = express.Router();
const { validateTask } = require('../middlewares/validator');
const { 
  getTasks, 
  getTaskById, 
  createTask, 
  updateTask, 
  deleteTask, 
  markComplete, 
  updateStatus 
} = require('../controllers/taskController');

// Get all tasks (with filter/search/sort)
router.get('/', getTasks);

// Get task by id
router.get('/:id', getTaskById);

// Create task
router.post('/', validateTask, createTask);

// Update task (PUT)
router.put('/:id', validateTask, updateTask);

// Delete task
router.delete('/:id', deleteTask);

// Mark as completed
router.patch('/:id/complete', markComplete);

// Update only status
router.patch('/:id/status', updateStatus);

module.exports = router;
