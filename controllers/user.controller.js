let { dataUser } = require('../data');

// GET /users - Lấy tất cả users
const getAllUsers = (req, res) => {
    res.json(dataUser);
};

// GET /users/:username - Lấy user theo username
const getUserByUsername = (req, res) => {
    const user = dataUser.find(u => u.username === req.params.username);
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(user);
};

// POST /users - Tạo user mới
const createUser = (req, res) => {
    const newUser = {
        ...req.body,
        creationAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    };
    dataUser.push(newUser);
    res.status(201).json(newUser);
};

// PUT /users/:username - Cập nhật user theo username
const updateUser = (req, res) => {
    const index = dataUser.findIndex(u => u.username === req.params.username);
    if (index === -1) return res.status(404).json({ message: 'User not found' });

    dataUser[index] = {
        ...dataUser[index],
        ...req.body,
        updatedAt: new Date().toISOString()
    };
    res.json(dataUser[index]);
};

// DELETE /users/:username - Xoá user theo username
const deleteUser = (req, res) => {
    const index = dataUser.findIndex(u => u.username === req.params.username);
    if (index === -1) return res.status(404).json({ message: 'User not found' });

    const deleted = dataUser.splice(index, 1);
    res.json(deleted[0]);
};

module.exports = {
    getAllUsers,
    getUserByUsername,
    createUser,
    updateUser,
    deleteUser
};
