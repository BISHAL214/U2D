import { Injectable } from '@nestjs/common';
import { IStorageProvider } from './storage.interface';
import * as fs from 'fs/promises';
import * as path from 'path';
import { StorageError } from '@fileshare/shared-utils';

@Injectable()
export class LocalStorageProvider implements IStorageProvider {
  private readonly uploadDir: string;

  constructor() {
    this.uploadDir = process.env.UPLOAD_DIR || path.join(process.cwd(), 'uploads');
    this.ensureUploadDir();
  }

  private async ensureUploadDir() {
    try {
      await fs.access(this.uploadDir);
    } catch {
      await fs.mkdir(this.uploadDir, { recursive: true });
    }
  }

  async saveFile(fileBuffer: Buffer, fileName: string): Promise<string> {
    try {
      const filePath = path.join(this.uploadDir, fileName);
      await fs.writeFile(filePath, fileBuffer);
      return filePath;
    } catch (error: any) {
      throw new StorageError(`Failed to save file: ${error?.message || 'Unknown error'}`);
    }
  }

  async getFile(fileName: string): Promise<Buffer> {
    try {
      const filePath = path.join(this.uploadDir, fileName);
      return await fs.readFile(filePath);
    } catch (error: any) {
      throw new StorageError(`Failed to read file: ${error?.message || 'Unknown error'}`);
    }
  }

  async deleteFile(fileName: string): Promise<void> {
    try {
      const filePath = path.join(this.uploadDir, fileName);
      await fs.unlink(filePath);
    } catch (error: any) {
      throw new StorageError(`Failed to delete file: ${error?.message || 'Unknown error'}`);
    }
  }

  async fileExists(fileName: string): Promise<boolean> {
    try {
      const filePath = path.join(this.uploadDir, fileName);
      await fs.access(filePath);
      return true;
    } catch {
      return false;
    }
  }
}
