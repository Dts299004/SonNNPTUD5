const express = require('express');
const app = express();
const port = 3000;
let { dataRole, dataUser } = require('./data');

app.use(express.json());

// --- ROLE CRUD ---

// Get all roles
app.get('/roles', (req, res) => {
    res.json(dataRole);
});

// Get role by ID
app.get('/roles/:id', (req, res) => {
    const role = dataRole.find(r => r.id === req.params.id);
    if (!role) return res.status(404).send('Role not found');
    res.json(role);
});

// Create role
app.post('/roles', (req, res) => {
    const newRole = {
        id: `r${dataRole.length + 1}`,
        ...req.body,
        creationAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    };
    dataRole.push(newRole);
    res.status(201).json(newRole);
});

// Update role
app.put('/roles/:id', (req, res) => {
    const index = dataRole.findIndex(r => r.id === req.params.id);
    if (index === -1) return res.status(404).send('Role not found');

    dataRole[index] = {
        ...dataRole[index],
        ...req.body,
        updatedAt: new Date().toISOString()
    };
    res.json(dataRole[index]);
});

// Delete role
app.delete('/roles/:id', (req, res) => {
    const index = dataRole.findIndex(r => r.id === req.params.id);
    if (index === -1) return res.status(404).send('Role not found');

    const deleted = dataRole.splice(index, 1);
    res.json(deleted[0]);
});

// --- USER CRUD ---

// Get all users
app.get('/users', (req, res) => {
    res.json(dataUser);
});

// Get user by username
app.get('/users/:username', (req, res) => {
    const user = dataUser.find(u => u.username === req.params.username);
    if (!user) return res.status(404).send('User not found');
    res.json(user);
});

// Create user
app.post('/users', (req, res) => {
    const newUser = {
        ...req.body,
        creationAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    };
    dataUser.push(newUser);
    res.status(201).json(newUser);
});

// Update user
app.put('/users/:username', (req, res) => {
    const index = dataUser.findIndex(u => u.username === req.params.username);
    if (index === -1) return res.status(404).send('User not found');

    dataUser[index] = {
        ...dataUser[index],
        ...req.body,
        updatedAt: new Date().toISOString()
    };
    res.json(dataUser[index]);
});

// Delete user
app.delete('/users/:username', (req, res) => {
    const index = dataUser.findIndex(u => u.username === req.params.username);
    if (index === -1) return res.status(404).send('User not found');

    const deleted = dataUser.splice(index, 1);
    res.json(deleted[0]);
});

// --- SPECIAL REQUEST ---

// Thêm request /roles/:id/users để lấy ra tất cả user trong role
app.get('/roles/:id/users', (req, res) => {
    const usersInRole = dataUser.filter(u => u.role.id === req.params.id);
    res.json(usersInRole);
});

app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
}).on('error', (err) => {
    console.error('Server error:', err);
});
