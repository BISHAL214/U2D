export declare function generateUniqueId(): string;
export declare function generateShareToken(): string;
export declare function formatFileSize(bytes: number): string;
export declare function validateFileSize(size: number): boolean;
export declare function validateMimeType(mimeType: string): boolean;
export declare function sanitizeFileName(fileName: string): string;
export declare function getFileExtension(fileName: string): string;
export declare class AppError extends Error {
    statusCode: number;
    message: string;
    isOperational: boolean;
    constructor(statusCode: number, message: string, isOperational?: boolean);
}
export declare class ValidationError extends AppError {
    constructor(message: string);
}
export declare class NotFoundError extends AppError {
    constructor(message: string);
}
export declare class StorageError extends AppError {
    constructor(message: string);
}
//# sourceMappingURL=index.d.ts.map