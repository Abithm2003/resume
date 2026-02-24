const express = require('express')
const cors = require('cors')
const resumeRouter = require('./routes/resume')
const contactRouter = require('./routes/contact')

const app = express()
const PORT = 3001

app.use(cors({ origin: 'http://localhost:5173' }))
app.use(express.json())

app.use('/api/resume', resumeRouter)
app.use('/api/contact', contactRouter)

app.get('/api/health', (req, res) => res.json({ status: 'ok' }))

app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`)
})
