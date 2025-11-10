import { Request, Response, NextFunction } from 'express'
import jwt from 'jsonwebtoken'
import { UserModel } from '../models/User.model.js'
import { AppError } from '../middleware/errorHandler.js'
import { logger } from '../config/logger.js'

/**
 * Generate JWT Token
 */
const generateToken = (userId: string, email: string): string => {
  return jwt.sign(
    { id: userId, email },
    process.env.JWT_SECRET!,
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  )
}

/**
 * Register a new user
 */
export const register = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { email, password, name } = req.body

    // Validate input
    if (!email || !password || !name) {
      throw new AppError('Email, password, and name are required', 400)
    }

    // Check if user already exists
    const existingUser = await UserModel.findByEmail(email)
    if (existingUser) {
      throw new AppError('User already exists with this email', 409)
    }

    // Create user
    const user = await UserModel.create(email, password, name)

    // Generate token
    const token = generateToken(user.id, user.email)

    logger.info(`New user registered: ${user.email}`)

    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      data: {
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
        },
        token,
      },
    })
  } catch (error) {
    next(error)
  }
}

/**
 * Login user
 */
export const login = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { email, password } = req.body

    // Validate input
    if (!email || !password) {
      throw new AppError('Email and password are required', 400)
    }

    // Find user
    const user = await UserModel.findByEmail(email)
    if (!user) {
      throw new AppError('Invalid credentials', 401)
    }

    // Verify password
    const isValidPassword = await UserModel.verifyPassword(password, user.password)
    if (!isValidPassword) {
      throw new AppError('Invalid credentials', 401)
    }

    // Generate token
    const token = generateToken(user.id, user.email)

    logger.info(`User logged in: ${user.email}`)

    res.json({
      success: true,
      message: 'Login successful',
      data: {
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
        },
        token,
      },
    })
  } catch (error) {
    next(error)
  }
}

/**
 * Get current user profile
 */
export const getProfile = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const userId = (req as any).user.id

    const user = await UserModel.findById(userId)
    if (!user) {
      throw new AppError('User not found', 404)
    }

    res.json({
      success: true,
      data: {
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
          created_at: user.created_at,
        },
      },
    })
  } catch (error) {
    next(error)
  }
}
