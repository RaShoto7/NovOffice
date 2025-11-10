import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import rateLimit from 'express-rate-limit'
import dotenv from 'dotenv'
import { logger } from './config/logger.js'
import { errorHandler } from './middleware/errorHandler.js'
import authRoutes from './routes/auth.routes.js'
import taskRoutes from './routes/task.routes.js'

// Load environment variables
dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000

/**
 * Security Middleware
 */
app.use(helmet())
app.use(cors({
  origin: process.env.ALLOWED_ORIGINS?.split(',') || ['http://localhost:3000'],
  credentials: true,
}))

/**
 * Rate Limiting
 */
const limiter = rateLimit({
  windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS || '900000'),
  max: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS || '100'),
  message: 'Too many requests from this IP, please try again later.',
})
app.use('/api', limiter)

/**
 * Body Parsing Middleware
 */
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

/**
 * Health Check Route
 */
app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: process.env.NODE_ENV,
  })
})

/**
 * API Routes
 */
app.use('/api/auth', authRoutes)
app.use('/api/tasks', taskRoutes)

/**
 * 404 Handler
 */
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
    path: req.path,
  })
})

/**
 * Error Handler
 */
app.use(errorHandler)

/**
 * Start Server
 */
app.listen(PORT, () => {
  logger.info(`🚀 NovOffice Backend running on port ${PORT}`)
  logger.info(`📝 Environment: ${process.env.NODE_ENV}`)
  logger.info(`🌍 CORS enabled for: ${process.env.ALLOWED_ORIGINS}`)
})

export default app
