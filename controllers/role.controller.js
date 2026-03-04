let { dataRole, dataUser } = require('../data');

// GET /roles - Lấy tất cả roles
const getAllRoles = (req, res) => {
    res.json(dataRole);
};

// GET /roles/:id - Lấy role theo ID
const getRoleById = (req, res) => {
    const role = dataRole.find(r => r.id === req.params.id);
    if (!role) return res.status(404).json({ message: 'Role not found' });
    res.json(role);
};

// POST /roles - Tạo role mới
const createRole = (req, res) => {
    const newRole = {
        id: `r${dataRole.length + 1}`,
        ...req.body,
        creationAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    };
    dataRole.push(newRole);
    res.status(201).json(newRole);
};

// PUT /roles/:id - Cập nhật role
const updateRole = (req, res) => {
    const index = dataRole.findIndex(r => r.id === req.params.id);
    if (index === -1) return res.status(404).json({ message: 'Role not found' });

    dataRole[index] = {
        ...dataRole[index],
        ...req.body,
        updatedAt: new Date().toISOString()
    };
    res.json(dataRole[index]);
};

// DELETE /roles/:id - Xoá role
const deleteRole = (req, res) => {
    const index = dataRole.findIndex(r => r.id === req.params.id);
    if (index === -1) return res.status(404).json({ message: 'Role not found' });

    const deleted = dataRole.splice(index, 1);
    res.json(deleted[0]);
};

// GET /roles/:id/users - Lấy tất cả users trong một role
const getUsersByRole = (req, res) => {
    const usersInRole = dataUser.filter(u => u.role.id === req.params.id);
    res.json(usersInRole);
};

module.exports = {
    getAllRoles,
    getRoleById,
    createRole,
    updateRole,
    deleteRole,
    getUsersByRole
};
