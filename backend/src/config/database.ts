import pkg from 'pg'
const { Pool } = pkg
import dotenv from 'dotenv'
import { logger } from './logger.js'

dotenv.config()

/**
 * PostgreSQL Database Pool Configuration
 * Optimized for production use on French VPS (Scaleway/OVH)
 */
export const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432'),
  database: process.env.DB_NAME || 'novoffice',
  user: process.env.DB_USER || 'novoffice_user',
  password: process.env.DB_PASSWORD,
  max: 20, // Maximum number of clients in the pool
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
})

/**
 * Test database connection
 */
pool.on('connect', () => {
  logger.info('✅ Connected to PostgreSQL database')
})

pool.on('error', (err) => {
  logger.error('❌ Unexpected database error:', err)
  process.exit(-1)
})

/**
 * Execute a query
 */
export const query = async (text: string, params?: any[]) => {
  const start = Date.now()
  try {
    const res = await pool.query(text, params)
    const duration = Date.now() - start
    logger.debug('Executed query', { text, duration, rows: res.rowCount })
    return res
  } catch (error) {
    logger.error('Query error', { text, error })
    throw error
  }
}

/**
 * Test connection on startup
 */
export const testConnection = async () => {
  try {
    const result = await query('SELECT NOW()')
    logger.info(`✅ Database connection test successful: ${result.rows[0].now}`)
    return true
  } catch (error) {
    logger.error('❌ Database connection test failed:', error)
    return false
  }
}
