import { query } from '../config/database.js'

/**
 * Task Interface
 */
export interface Task {
  id: string
  user_id: string
  title: string
  description?: string
  status: 'todo' | 'inProgress' | 'completed'
  priority: 'low' | 'medium' | 'high'
  due_date?: Date
  tags?: string[]
  created_at: Date
  updated_at: Date
}

/**
 * Task Model
 * Handles database operations for tasks
 */
export class TaskModel {
  /**
   * Create a new task
   */
  static async create(userId: string, taskData: Partial<Task>): Promise<Task> {
    const {
      title,
      description,
      status = 'todo',
      priority = 'medium',
      due_date,
      tags,
    } = taskData

    const result = await query(
      `INSERT INTO tasks (user_id, title, description, status, priority, due_date, tags)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       RETURNING *`,
      [userId, title, description, status, priority, due_date, tags || []]
    )

    return result.rows[0]
  }

  /**
   * Find all tasks for a user
   */
  static async findByUserId(userId: string): Promise<Task[]> {
    const result = await query(
      'SELECT * FROM tasks WHERE user_id = $1 ORDER BY created_at DESC',
      [userId]
    )

    return result.rows
  }

  /**
   * Find task by ID
   */
  static async findById(taskId: string, userId: string): Promise<Task | null> {
    const result = await query(
      'SELECT * FROM tasks WHERE id = $1 AND user_id = $2',
      [taskId, userId]
    )

    return result.rows[0] || null
  }

  /**
   * Update task
   */
  static async update(taskId: string, userId: string, updates: Partial<Task>): Promise<Task> {
    const fields = []
    const values = []
    let paramCount = 1

    for (const [key, value] of Object.entries(updates)) {
      if (key !== 'id' && key !== 'user_id') {
        fields.push(`${key} = $${paramCount}`)
        values.push(value)
        paramCount++
      }
    }

    values.push(taskId, userId)

    const result = await query(
      `UPDATE tasks
       SET ${fields.join(', ')}, updated_at = CURRENT_TIMESTAMP
       WHERE id = $${paramCount} AND user_id = $${paramCount + 1}
       RETURNING *`,
      values
    )

    return result.rows[0]
  }

  /**
   * Delete task
   */
  static async delete(taskId: string, userId: string): Promise<boolean> {
    const result = await query(
      'DELETE FROM tasks WHERE id = $1 AND user_id = $2',
      [taskId, userId]
    )

    return (result.rowCount ?? 0) > 0
  }

  /**
   * Get tasks by status
   */
  static async findByStatus(
    userId: string,
    status: 'todo' | 'inProgress' | 'completed'
  ): Promise<Task[]> {
    const result = await query(
      'SELECT * FROM tasks WHERE user_id = $1 AND status = $2 ORDER BY created_at DESC',
      [userId, status]
    )

    return result.rows
  }

  /**
   * Get tasks by priority
   */
  static async findByPriority(
    userId: string,
    priority: 'low' | 'medium' | 'high'
  ): Promise<Task[]> {
    const result = await query(
      'SELECT * FROM tasks WHERE user_id = $1 AND priority = $2 ORDER BY created_at DESC',
      [userId, priority]
    )

    return result.rows
  }
}
