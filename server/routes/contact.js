const express = require('express')
const router = express.Router()

router.post('/', (req, res) => {
    const { name, email, message } = req.body

    if (!name || !email || !message) {
        return res.status(400).json({ error: 'All fields are required.' })
    }

    // Log the contact message to the server console
    console.log('\n📬 New Contact Message Received:')
    console.log(`  From: ${name} <${email}>`)
    console.log(`  Message: ${message}`)
    console.log(`  Time: ${new Date().toISOString()}\n`)

    res.json({ success: true, message: 'Message received!' })
})

module.exports = router
