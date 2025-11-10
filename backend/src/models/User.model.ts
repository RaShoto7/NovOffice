import { query } from '../config/database.js'
import bcrypt from 'bcrypt'

/**
 * User Interface
 */
export interface User {
  id: string
  email: string
  password: string
  name: string
  created_at: Date
  updated_at: Date
}

/**
 * User Model
 * Handles database operations for users
 */
export class UserModel {
  /**
   * Create a new user
   */
  static async create(email: string, password: string, name: string): Promise<User> {
    const hashedPassword = await bcrypt.hash(password, 10)

    const result = await query(
      `INSERT INTO users (email, password, name)
       VALUES ($1, $2, $3)
       RETURNING id, email, name, created_at, updated_at`,
      [email, hashedPassword, name]
    )

    return result.rows[0]
  }

  /**
   * Find user by email
   */
  static async findByEmail(email: string): Promise<User | null> {
    const result = await query(
      'SELECT * FROM users WHERE email = $1',
      [email]
    )

    return result.rows[0] || null
  }

  /**
   * Find user by ID
   */
  static async findById(id: string): Promise<User | null> {
    const result = await query(
      'SELECT id, email, name, created_at, updated_at FROM users WHERE id = $1',
      [id]
    )

    return result.rows[0] || null
  }

  /**
   * Verify password
   */
  static async verifyPassword(plainPassword: string, hashedPassword: string): Promise<boolean> {
    return bcrypt.compare(plainPassword, hashedPassword)
  }

  /**
   * Update user
   */
  static async update(id: string, updates: Partial<User>): Promise<User> {
    const fields = []
    const values = []
    let paramCount = 1

    for (const [key, value] of Object.entries(updates)) {
      if (key !== 'id' && key !== 'password') {
        fields.push(`${key} = $${paramCount}`)
        values.push(value)
        paramCount++
      }
    }

    values.push(id)

    const result = await query(
      `UPDATE users
       SET ${fields.join(', ')}, updated_at = CURRENT_TIMESTAMP
       WHERE id = $${paramCount}
       RETURNING id, email, name, created_at, updated_at`,
      values
    )

    return result.rows[0]
  }
}
