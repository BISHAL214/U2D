export interface FileMetadata {
    id: string;
    originalName: string;
    storedName: string;
    mimeType: string;
    size: number;
    uploadedAt: Date;
    shareToken?: string;
    downloadCount: number;
}
export interface UploadFileDto {
    originalName: string;
    mimeType: string;
    size: number;
}
export interface UploadResponseDto {
    fileId: string;
    originalName: string;
    size: number;
    uploadedAt: string;
    message: string;
}
export interface DownloadResponseDto {
    fileId: string;
    originalName: string;
    mimeType: string;
    size: number;
    downloadUrl: string;
}
export interface ShareLinkDto {
    fileId: string;
    shareToken: string;
    shareUrl: string;
    expiresAt?: string;
}
export interface FileListDto {
    files: FileMetadata[];
    total: number;
    page: number;
    pageSize: number;
}
export interface ErrorResponseDto {
    statusCode: number;
    message: string;
    error: string;
    timestamp: string;
    path: string;
}
export declare enum FileStorageType {
    LOCAL = "local",
    S3 = "s3"
}
export interface StorageConfig {
    type: FileStorageType;
    localPath?: string;
    s3Bucket?: string;
    s3Region?: string;
}
export declare const MAX_FILE_SIZE: number;
export declare const ALLOWED_MIME_TYPES: string[];
//# sourceMappingURL=index.d.ts.map