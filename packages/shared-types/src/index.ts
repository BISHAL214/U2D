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

export enum FileStorageType {
  LOCAL = 'local',
  S3 = 's3',
}

export interface StorageConfig {
  type: FileStorageType;
  localPath?: string;
  s3Bucket?: string;
  s3Region?: string;
}

export const MAX_FILE_SIZE = 100 * 1024 * 1024;
export const ALLOWED_MIME_TYPES = [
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
