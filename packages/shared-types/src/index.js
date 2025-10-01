"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ALLOWED_MIME_TYPES = exports.MAX_FILE_SIZE = exports.FileStorageType = void 0;
var FileStorageType;
(function (FileStorageType) {
    FileStorageType["LOCAL"] = "local";
    FileStorageType["S3"] = "s3";
})(FileStorageType || (exports.FileStorageType = FileStorageType = {}));
exports.MAX_FILE_SIZE = 100 * 1024 * 1024;
exports.ALLOWED_MIME_TYPES = [
    'image/jpeg',
    'image/png',
    'image/gif',
    'image/webp',
    'application/pdf',
    'application/zip',
    'application/x-zip-compressed',
    'text/plain',
    'text/csv',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/vnd.ms-excel',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
];
//# sourceMappingURL=index.js.map