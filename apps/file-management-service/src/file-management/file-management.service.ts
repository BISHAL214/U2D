import { Injectable, Inject } from '@nestjs/common';
import { DatabaseService } from '../database/database.service';
import { IStorageProvider } from '../storage/storage.interface';
import { FileListDto, ShareLinkDto } from '@fileshare/shared-types';
import { generateShareToken, NotFoundError } from '@fileshare/shared-utils';

@Injectable()
export class FileManagementService {
  constructor(
    private readonly databaseService: DatabaseService,
    @Inject('STORAGE_PROVIDER')
    private readonly storageProvider: IStorageProvider,
  ) {}

  getFileInfo(fileId: string) {
    const file = this.databaseService.getFileById(fileId);
    if (!file) {
      throw new NotFoundError(`File with ID ${fileId} not found`);
    }
    return file;
  }

  listFiles(page: number, pageSize: number): FileListDto {
    const { files, total } = this.databaseService.getAllFiles(page, pageSize);
    return {
      files,
      total,
      page,
      pageSize,
    };
  }

  generateShareLink(fileId: string): ShareLinkDto {
    const file = this.databaseService.getFileById(fileId);
    if (!file) {
      throw new NotFoundError(`File with ID ${fileId} not found`);
    }

    if (!file.shareToken) {
      const shareToken = generateShareToken();
      this.databaseService.updateShareToken(fileId, shareToken);
      file.shareToken = shareToken;
    }

    const baseUrl = process.env.DOWNLOAD_SERVICE_URL || 'http://localhost:3002';
    const shareUrl = `${baseUrl}/download/share/${file.shareToken}`;

    return {
      fileId,
      shareToken: file.shareToken,
      shareUrl,
    };
  }

  async deleteFile(fileId: string): Promise<void> {
    const file = this.databaseService.getFileById(fileId);
    if (!file) {
      throw new NotFoundError(`File with ID ${fileId} not found`);
    }

    await this.storageProvider.deleteFile(file.storedName);
    this.databaseService.deleteFile(fileId);
  }
}
