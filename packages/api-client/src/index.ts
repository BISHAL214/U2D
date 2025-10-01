import axios, { AxiosInstance } from 'axios';
import type {
  UploadResponseDto,
  DownloadResponseDto,
  ShareLinkDto,
  FileListDto,
} from '@fileshare/shared-types';

export class FileShareApiClient {
  private uploadClient: AxiosInstance;
  private downloadClient: AxiosInstance;
  private fileManagementClient: AxiosInstance;

  constructor(baseUrls: {
    upload: string;
    download: string;
    fileManagement: string;
  }) {
    this.uploadClient = axios.create({
      baseURL: baseUrls.upload,
      timeout: 300000,
    });

    this.downloadClient = axios.create({
      baseURL: baseUrls.download,
      timeout: 300000,
      responseType: 'blob',
    });

    this.fileManagementClient = axios.create({
      baseURL: baseUrls.fileManagement,
      timeout: 30000,
    });
  }

  async uploadFile(
    file: any,
    onProgress?: (progress: number) => void,
  ): Promise<UploadResponseDto> {
    const formData = typeof FormData !== 'undefined' ? new FormData() : null;
    if (formData) {
      formData.append('file', file);
    }

    const response = await this.uploadClient.post<UploadResponseDto>('/upload', formData, {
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

  async downloadFile(fileId: string): Promise<any> {
    const response = await this.downloadClient.get(`/download/${fileId}`);
    return response.data;
  }

  async downloadByShareToken(shareToken: string): Promise<any> {
    const response = await this.downloadClient.get(`/download/share/${shareToken}`);
    return response.data;
  }

  async getFileInfo(fileId: string): Promise<DownloadResponseDto> {
    const response = await this.fileManagementClient.get<DownloadResponseDto>(
      `/files/${fileId}`,
    );
    return response.data;
  }

  async listFiles(page = 1, pageSize = 20): Promise<FileListDto> {
    const response = await this.fileManagementClient.get<FileListDto>('/files', {
      params: { page, pageSize },
    });
    return response.data;
  }

  async generateShareLink(fileId: string): Promise<ShareLinkDto> {
    const response = await this.fileManagementClient.post<ShareLinkDto>(
      `/files/${fileId}/share`,
    );
    return response.data;
  }

  async deleteFile(fileId: string): Promise<void> {
    await this.fileManagementClient.delete(`/files/${fileId}`);
  }
}
