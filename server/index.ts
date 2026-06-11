import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import scoreRoutes from './routes/scores'
import certificateRoutes from './routes/certificates'
import studentRoutes from './routes/students'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000

// Middleware
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// API Routes
app.use('/api/scores', scoreRoutes)
app.use('/api/certificates', certificateRoutes)
app.use('/api/students', studentRoutes)

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Scorebook API is running' })
})

// Error handling middleware
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error(err.stack)
  res.status(err.status || 500).json({
    error: err.message || 'Internal Server Error',
  })
})

app.listen(PORT, () => {
  console.log(`🚀 Scorebook API running on http://localhost:${PORT}`)
})

export default app
