/**
 * idHandler.js
 * Xử lý tạo và kiểm tra ID
 */

// Tạo ID ngẫu nhiên dạng chuỗi
const generateId = (prefix = '') => {
    const timestamp = Date.now().toString(36);
    const random = Math.random().toString(36).substr(2, 5);
    return `${prefix}${timestamp}${random}`;
};

// Tạo ID tăng dần cho role (r1, r2, ...)
const generateRoleId = (dataArray) => {
    if (!dataArray || dataArray.length === 0) return 'r1';
    const maxId = dataArray.reduce((max, item) => {
        const num = parseInt(item.id.replace(/\D/g, ''), 10);
        return num > max ? num : max;
    }, 0);
    return `r${maxId + 1}`;
};

// Kiểm tra ID có tồn tại không
const isIdExist = (dataArray, id, field = 'id') => {
    return dataArray.some(item => item[field] === id);
};

module.exports = { generateId, generateRoleId, isIdExist };
