"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.StorageError = exports.NotFoundError = exports.ValidationError = exports.AppError = void 0;
exports.generateUniqueId = generateUniqueId;
exports.generateShareToken = generateShareToken;
exports.formatFileSize = formatFileSize;
exports.validateFileSize = validateFileSize;
exports.validateMimeType = validateMimeType;
exports.sanitizeFileName = sanitizeFileName;
exports.getFileExtension = getFileExtension;
const shared_types_1 = require("@fileshare/shared-types");
function generateUniqueId() {
    return `${Date.now()}-${Math.random().toString(36).substring(2, 15)}`;
}
function generateShareToken() {
    return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
}
function formatFileSize(bytes) {
    if (bytes === 0)
        return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
}
function validateFileSize(size) {
    return size > 0 && size <= shared_types_1.MAX_FILE_SIZE;
}
function validateMimeType(mimeType) {
    return shared_types_1.ALLOWED_MIME_TYPES.includes(mimeType);
}
function sanitizeFileName(fileName) {
    return fileName.replace(/[^a-zA-Z0-9.-]/g, '_');
}
function getFileExtension(fileName) {
    const parts = fileName.split('.');
    return parts.length > 1 ? parts[parts.length - 1] : '';
}
class AppError extends Error {
    constructor(statusCode, message, isOperational = true) {
        super(message);
        this.statusCode = statusCode;
        this.message = message;
        this.isOperational = isOperational;
        Object.setPrototypeOf(this, AppError.prototype);
    }
}
exports.AppError = AppError;
class ValidationError extends AppError {
    constructor(message) {
        super(400, message);
        Object.setPrototypeOf(this, ValidationError.prototype);
    }
}
exports.ValidationError = ValidationError;
class NotFoundError extends AppError {
    constructor(message) {
        super(404, message);
        Object.setPrototypeOf(this, NotFoundError.prototype);
    }
}
exports.NotFoundError = NotFoundError;
class StorageError extends AppError {
    constructor(message) {
        super(500, message);
        Object.setPrototypeOf(this, StorageError.prototype);
    }
}
exports.StorageError = StorageError;
//# sourceMappingURL=index.js.map