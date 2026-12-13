// Maps HTTP methods + paths under /api/tasks to controller functions.
const { Router } = require('express');
const ctrl = require('../controllers/task.controller');
const asyncHandler = require('../utils/asyncHandler');
const {
  validateFullTask,
  validatePartialTask,
  validateId,
  validateQuery,
} = require('../middleware/validate');

const router = Router();

router
  .route('/')
  .post(validateFullTask, asyncHandler(ctrl.createTask))
  .get(validateQuery, asyncHandler(ctrl.listTasks));

router
  .route('/:id')
  .all(validateId)
  .get(asyncHandler(ctrl.getTask))
  .put(validateFullTask, asyncHandler(ctrl.replaceTask))
  .patch(validatePartialTask, asyncHandler(ctrl.updateTask))
  .delete(asyncHandler(ctrl.deleteTask));

module.exports = router;
