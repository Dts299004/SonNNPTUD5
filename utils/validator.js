/**
 * validator.js
 * Kiểm tra và xác thực dữ liệu đầu vào
 */

// Kiểm tra email hợp lệ
const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

// Kiểm tra username hợp lệ (chữ thường, số, không có khoảng trắng)
const isValidUsername = (username) => {
    const usernameRegex = /^[a-z0-9_]{3,30}$/;
    return usernameRegex.test(username);
};

// Kiểm tra password đủ mạnh (ít nhất 6 ký tự)
const isValidPassword = (password) => {
    return typeof password === 'string' && password.length >= 6;
};

// Validate dữ liệu user khi tạo mới
const validateCreateUser = (body) => {
    const errors = [];
    if (!body.username || !isValidUsername(body.username)) {
        errors.push('Username không hợp lệ (chỉ gồm chữ thường, số, _, 3-30 ký tự)');
    }
    if (!body.email || !isValidEmail(body.email)) {
        errors.push('Email không hợp lệ');
    }
    if (!body.password || !isValidPassword(body.password)) {
        errors.push('Password phải có ít nhất 6 ký tự');
    }
    if (!body.fullName || body.fullName.trim() === '') {
        errors.push('fullName không được để trống');
    }
    return errors;
};

// Validate dữ liệu role khi tạo mới
const validateCreateRole = (body) => {
    const errors = [];
    if (!body.name || body.name.trim() === '') {
        errors.push('name không được để trống');
    }
    return errors;
};

module.exports = {
    isValidEmail,
    isValidUsername,
    isValidPassword,
    validateCreateUser,
    validateCreateRole
};
