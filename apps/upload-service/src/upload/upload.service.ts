import { Injectable, Inject, BadRequestException } from '@nestjs/common';
import { IStorageProvider } from '../storage/storage.interface';
import { DatabaseService } from '../database/database.service';
import {
  generateUniqueId,
  sanitizeFileName,
  validateFileSize,
  validateMimeType,
  ValidationError,
} from '@fileshare/shared-utils';
import { UploadResponseDto } from '@fileshare/shared-types';

@Injectable()
export class UploadService {
  constructor(
    @Inject('STORAGE_PROVIDER')
    private readonly storageProvider: IStorageProvider,
    private readonly databaseService: DatabaseService,
  ) {}

  async uploadFile(file: Express.Multer.File): Promise<UploadResponseDto> {
    if (!validateFileSize(file.size)) {
      throw new ValidationError(
        `File size exceeds maximum allowed size of 100MB`,
      );
    }

    if (!validateMimeType(file.mimetype)) {
      throw new ValidationError(
        `File type ${file.mimetype} is not allowed`,
      );
    }

    const fileId = generateUniqueId();
    const sanitizedName = sanitizeFileName(file.originalname);
    const storedName = `${fileId}-${sanitizedName}`;

    await this.storageProvider.saveFile(file.buffer, storedName);

    const uploadedAt = new Date();

    this.databaseService.insertFile({
      id: fileId,
      originalName: file.originalname,
      storedName,
      mimeType: file.mimetype,
      size: file.size,
      uploadedAt,
    });

    return {
      fileId,
      originalName: file.originalname,
      size: file.size,
      uploadedAt: uploadedAt.toISOString(),
      message: 'File uploaded successfully',
    };
  }
}
