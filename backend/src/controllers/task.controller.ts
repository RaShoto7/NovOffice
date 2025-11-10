import { Response, NextFunction } from 'express'
import { AuthRequest } from '../middleware/auth.middleware.js'
import { TaskModel } from '../models/Task.model.js'
import { AppError } from '../middleware/errorHandler.js'
import { logger } from '../config/logger.js'

/**
 * Get all tasks for current user
 */
export const getTasks = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const userId = req.user!.id

    const tasks = await TaskModel.findByUserId(userId)

    res.json({
      success: true,
      data: tasks,
    })
  } catch (error) {
    next(error)
  }
}

/**
 * Get single task
 */
export const getTask = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const userId = req.user!.id
    const taskId = req.params.id

    const task = await TaskModel.findById(taskId, userId)
    if (!task) {
      throw new AppError('Task not found', 404)
    }

    res.json({
      success: true,
      data: task,
    })
  } catch (error) {
    next(error)
  }
}

/**
 * Create new task
 */
export const createTask = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const userId = req.user!.id
    const taskData = req.body

    // Validate required fields
    if (!taskData.title) {
      throw new AppError('Task title is required', 400)
    }

    const task = await TaskModel.create(userId, taskData)

    logger.info(`Task created: ${task.id} by user ${userId}`)

    res.status(201).json({
      success: true,
      message: 'Task created successfully',
      data: task,
    })
  } catch (error) {
    next(error)
  }
}

/**
 * Update task
 */
export const updateTask = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const userId = req.user!.id
    const taskId = req.params.id
    const updates = req.body

    // Check if task exists
    const existingTask = await TaskModel.findById(taskId, userId)
    if (!existingTask) {
      throw new AppError('Task not found', 404)
    }

    const updatedTask = await TaskModel.update(taskId, userId, updates)

    logger.info(`Task updated: ${taskId} by user ${userId}`)

    res.json({
      success: true,
      message: 'Task updated successfully',
      data: updatedTask,
    })
  } catch (error) {
    next(error)
  }
}

/**
 * Delete task
 */
export const deleteTask = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const userId = req.user!.id
    const taskId = req.params.id

    const deleted = await TaskModel.delete(taskId, userId)
    if (!deleted) {
      throw new AppError('Task not found', 404)
    }

    logger.info(`Task deleted: ${taskId} by user ${userId}`)

    res.json({
      success: true,
      message: 'Task deleted successfully',
    })
  } catch (error) {
    next(error)
  }
}

/**
 * Get tasks by status
 */
export const getTasksByStatus = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const userId = req.user!.id
    const status = req.params.status as 'todo' | 'inProgress' | 'completed'

    const tasks = await TaskModel.findByStatus(userId, status)

    res.json({
      success: true,
      data: tasks,
    })
  } catch (error) {
    next(error)
  }
}
