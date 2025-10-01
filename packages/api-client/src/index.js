"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FileShareApiClient = void 0;
const axios_1 = __importDefault(require("axios"));
class FileShareApiClient {
    constructor(baseUrls) {
        this.uploadClient = axios_1.default.create({
            baseURL: baseUrls.upload,
            timeout: 300000,
        });
        this.downloadClient = axios_1.default.create({
            baseURL: baseUrls.download,
            timeout: 300000,
            responseType: 'blob',
        });
        this.fileManagementClient = axios_1.default.create({
            baseURL: baseUrls.fileManagement,
            timeout: 30000,
        });
    }
    async uploadFile(file, onProgress) {
        const formData = typeof FormData !== 'undefined' ? new FormData() : null;
        if (formData) {
            formData.append('file', file);
        }
        const response = await this.uploadClient.post('/upload', formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
            onUploadProgress: (progressEvent) => {
                if (onProgress && progressEvent.total) {
                    const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total);
                    onProgress(percentCompleted);
                }
            },
        });
        return response.data;
    }
    async downloadFile(fileId) {
        const response = await this.downloadClient.get(`/download/${fileId}`);
        return response.data;
    }
    async downloadByShareToken(shareToken) {
        const response = await this.downloadClient.get(`/download/share/${shareToken}`);
        return response.data;
    }
    async getFileInfo(fileId) {
        const response = await this.fileManagementClient.get(`/files/${fileId}`);
        return response.data;
    }
    async listFiles(page = 1, pageSize = 20) {
        const response = await this.fileManagementClient.get('/files', {
            params: { page, pageSize },
        });
        return response.data;
    }
    async generateShareLink(fileId) {
        const response = await this.fileManagementClient.post(`/files/${fileId}/share`);
        return response.data;
    }
    async deleteFile(fileId) {
        await this.fileManagementClient.delete(`/files/${fileId}`);
    }
}
exports.FileShareApiClient = FileShareApiClient;
//# sourceMappingURL=index.js.map