const express = require('express');
const router = express.Router();

// GET /products
router.get('/', (req, res) => {
    res.json({ message: 'Products route - coming soon' });
});

module.exports = router;
