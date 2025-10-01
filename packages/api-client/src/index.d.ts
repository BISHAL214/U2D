import type { UploadResponseDto, DownloadResponseDto, ShareLinkDto, FileListDto } from '@fileshare/shared-types';
export declare class FileShareApiClient {
    private uploadClient;
    private downloadClient;
    private fileManagementClient;
    constructor(baseUrls: {
        upload: string;
        download: string;
        fileManagement: string;
    });
    uploadFile(file: any, onProgress?: (progress: number) => void): Promise<UploadResponseDto>;
    downloadFile(fileId: string): Promise<any>;
    downloadByShareToken(shareToken: string): Promise<any>;
    getFileInfo(fileId: string): Promise<DownloadResponseDto>;
    listFiles(page?: number, pageSize?: number): Promise<FileListDto>;
    generateShareLink(fileId: string): Promise<ShareLinkDto>;
    deleteFile(fileId: string): Promise<void>;
}
//# sourceMappingURL=index.d.ts.map