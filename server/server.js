require('dotenv').config()
const express = require('express')
const cors = require('cors')
const connectDB = require('./config/db')

if (!process.env.JWT_SECRET) {
  console.error('JWT_SECRET is missing. Add it to your environment variables.')
  process.exit(1)
}

const app = express()

// Allowed website addresses (comma separated). Defaults to local development.
const allowedOrigins = (process.env.CLIENT_URL || 'http://localhost:5173')
  .split(',')
  .map((url) => url.trim())

app.use(cors({ origin: allowedOrigins }))
app.use(express.json({ limit: '1mb' }))

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' })
})

app.use('/api/auth', require('./routes/authRoutes'))
app.use('/api/tasks', require('./routes/taskRoutes'))
app.use('/api/notes', require('./routes/noteRoutes'))

// Unknown route (this must stay AFTER all the routes above)
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found.' })
})

const PORT = process.env.PORT || 5000

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`)
  })
})