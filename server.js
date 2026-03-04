const express = require('express');
const app = express();
const port = 3000;

// Middleware
app.use(express.json());

// Routes
const roleRouter = require('./routes/role.route');
const userRouter = require('./routes/user.route');

app.use('/roles', roleRouter);
app.use('/users', userRouter);

// Start server
app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
}).on('error', (err) => {
    console.error('Server error:', err);
});
