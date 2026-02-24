const express = require('express')
const router = express.Router()
const resumeData = require('../data/resume')

router.get('/', (req, res) => {
    res.json(resumeData)
})

module.exports = router
