/**
 * constant.js
 * Các hằng số dùng chung trong ứng dụng
 */

const PORT = process.env.PORT || 3000;

const STATUS = {
    ACTIVE: true,
    INACTIVE: false
};

const ROLES = {
    ADMIN: 'r1',
    EDITOR: 'r2',
    USER: 'r3'
};

const HTTP_STATUS = {
    OK: 200,
    CREATED: 201,
    BAD_REQUEST: 400,
    UNAUTHORIZED: 401,
    FORBIDDEN: 403,
    NOT_FOUND: 404,
    INTERNAL_SERVER_ERROR: 500
};

const MESSAGES = {
    USER_NOT_FOUND: 'User not found',
    ROLE_NOT_FOUND: 'Role not found',
    CREATED_SUCCESS: 'Created successfully',
    UPDATED_SUCCESS: 'Updated successfully',
    DELETED_SUCCESS: 'Deleted successfully'
};

module.exports = { PORT, STATUS, ROLES, HTTP_STATUS, MESSAGES };
