const express = require('express');
const router = express.Router();

// GET /categories
router.get('/', (req, res) => {
    res.json({ message: 'Categories route - coming soon' });
});

module.exports = router;
