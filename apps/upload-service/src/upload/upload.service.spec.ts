import { Test, TestingModule } from '@nestjs/testing';
import { UploadService } from './upload.service';
import { DatabaseService } from '../database/database.service';
import { IStorageProvider } from '../storage/storage.interface';

describe('UploadService', () => {
  let service: UploadService;
  let storageProvider: IStorageProvider;
  let databaseService: DatabaseService;

  const mockStorageProvider: IStorageProvider = {
    saveFile: jest.fn(),
    getFile: jest.fn(),
    deleteFile: jest.fn(),
    fileExists: jest.fn(),
  };

  const mockDatabaseService = {
    insertFile: jest.fn(),
    getFileById: jest.fn(),
    getAllFiles: jest.fn(),
    updateShareToken: jest.fn(),
    incrementDownloadCount: jest.fn(),
    deleteFile: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UploadService,
        {
          provide: 'STORAGE_PROVIDER',
          useValue: mockStorageProvider,
        },
        {
          provide: DatabaseService,
          useValue: mockDatabaseService,
        },
      ],
    }).compile();

    service = module.get<UploadService>(UploadService);
    storageProvider = module.get<IStorageProvider>('STORAGE_PROVIDER');
    databaseService = module.get<DatabaseService>(DatabaseService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('uploadFile', () => {
    it('should upload a file successfully', async () => {
      const mockFile: Express.Multer.File = {
        fieldname: 'file',
        originalname: 'test.pdf',
        encoding: '7bit',
        mimetype: 'application/pdf',
        buffer: Buffer.from('test'),
        size: 1024,
      } as Express.Multer.File;

      (storageProvider.saveFile as jest.Mock).mockResolvedValue('/path/to/file');
      (databaseService.insertFile as jest.Mock).mockReturnValue(undefined);

      const result = await service.uploadFile(mockFile);

      expect(result).toHaveProperty('fileId');
      expect(result).toHaveProperty('originalName', 'test.pdf');
      expect(result).toHaveProperty('size', 1024);
      expect(result).toHaveProperty('message', 'File uploaded successfully');
      expect(storageProvider.saveFile).toHaveBeenCalled();
      expect(databaseService.insertFile).toHaveBeenCalled();
    });

    it('should reject files exceeding size limit', async () => {
      const mockFile: Express.Multer.File = {
        fieldname: 'file',
        originalname: 'large.pdf',
        encoding: '7bit',
        mimetype: 'application/pdf',
        buffer: Buffer.from('test'),
        size: 101 * 1024 * 1024,
      } as Express.Multer.File;

      await expect(service.uploadFile(mockFile)).rejects.toThrow();
    });

    it('should reject files with invalid mime type', async () => {
      const mockFile: Express.Multer.File = {
        fieldname: 'file',
        originalname: 'test.exe',
        encoding: '7bit',
        mimetype: 'application/x-msdownload',
        buffer: Buffer.from('test'),
        size: 1024,
      } as Express.Multer.File;

      await expect(service.uploadFile(mockFile)).rejects.toThrow();
    });
  });
});
