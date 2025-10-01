import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { IStorageProvider } from '../storage/storage.interface';
import { DatabaseService } from '../database/database.service';
import { NotFoundError } from '@fileshare/shared-utils';
import { Response } from 'express';

@Injectable()
export class DownloadService {
  constructor(
    @Inject('STORAGE_PROVIDER')
    private readonly storageProvider: IStorageProvider,
    private readonly databaseService: DatabaseService,
  ) {}

  async downloadFile(fileId: string, res: Response): Promise<void> {
    const fileMetadata = this.databaseService.getFileById(fileId);

    if (!fileMetadata) {
      throw new NotFoundError(`File with ID ${fileId} not found`);
    }

    const fileBuffer = await this.storageProvider.getFile(fileMetadata.storedName);

    this.databaseService.incrementDownloadCount(fileId);

    res.setHeader('Content-Type', fileMetadata.mimeType);
    res.setHeader('Content-Disposition', `attachment; filename="${fileMetadata.originalName}"`);
    res.setHeader('Content-Length', fileMetadata.size.toString());
    
    res.send(fileBuffer);
  }

  async downloadByShareToken(shareToken: string, res: Response): Promise<void> {
    const fileMetadata = this.databaseService.getFileByShareToken(shareToken);

    if (!fileMetadata) {
      throw new NotFoundError(`File with share token not found`);
    }

    const fileBuffer = await this.storageProvider.getFile(fileMetadata.storedName);

    this.databaseService.incrementDownloadCount(fileMetadata.id);

    res.setHeader('Content-Type', fileMetadata.mimeType);
    res.setHeader('Content-Disposition', `attachment; filename="${fileMetadata.originalName}"`);
    res.setHeader('Content-Length', fileMetadata.size.toString());
    
    res.send(fileBuffer);
  }
}
