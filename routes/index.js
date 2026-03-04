// Routes
const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
    res.json({ message: 'Welcome to SonNNPTUD5 API', version: '1.0.0' });
});

module.exports = router;
