import { Router } from 'express'
import {
  getTasks,
  getTask,
  createTask,
  updateTask,
  deleteTask,
  getTasksByStatus,
} from '../controllers/task.controller.js'
import { authenticate } from '../middleware/auth.middleware.js'

const router = Router()

// All task routes require authentication
router.use(authenticate)

/**
 * @route   GET /api/tasks
 * @desc    Get all tasks for current user
 * @access  Private
 */
router.get('/', getTasks)

/**
 * @route   GET /api/tasks/status/:status
 * @desc    Get tasks by status
 * @access  Private
 */
router.get('/status/:status', getTasksByStatus)

/**
 * @route   GET /api/tasks/:id
 * @desc    Get single task
 * @access  Private
 */
router.get('/:id', getTask)

/**
 * @route   POST /api/tasks
 * @desc    Create new task
 * @access  Private
 */
router.post('/', createTask)

/**
 * @route   PUT /api/tasks/:id
 * @desc    Update task
 * @access  Private
 */
router.put('/:id', updateTask)

/**
 * @route   DELETE /api/tasks/:id
 * @desc    Delete task
 * @access  Private
 */
router.delete('/:id', deleteTask)

export default router
