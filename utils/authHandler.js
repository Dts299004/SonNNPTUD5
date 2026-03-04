/**
 * authHandler.js
 * Xử lý xác thực người dùng (Authentication Handler)
 */

// Kiểm tra token hợp lệ (middleware)
const verifyToken = (req, res, next) => {
    const token = req.headers['authorization'];
    if (!token) {
        return res.status(401).json({ message: 'Unauthorized: No token provided' });
    }
    // TODO: Implement JWT verification
    next();
};

// Kiểm tra quyền admin
const requireAdmin = (req, res, next) => {
    // TODO: Implement role-based access control
    next();
};

module.exports = { verifyToken, requireAdmin };
