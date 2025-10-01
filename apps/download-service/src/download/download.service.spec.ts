import { Test, TestingModule } from '@nestjs/testing';
import { DownloadService } from './download.service';
import { DatabaseService } from '../database/database.service';
import { IStorageProvider } from '../storage/storage.interface';
import { Response } from 'express';

describe('DownloadService', () => {
  let service: DownloadService;
  let databaseService: DatabaseService;
  let storageProvider: IStorageProvider;

  const mockStorageProvider: IStorageProvider = {
    saveFile: jest.fn(),
    getFile: jest.fn(),
    deleteFile: jest.fn(),
    fileExists: jest.fn(),
  };

  const mockDatabaseService = {
    getFileById: jest.fn(),
    getFileByShareToken: jest.fn(),
    incrementDownloadCount: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        DownloadService,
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

    service = module.get<DownloadService>(DownloadService);
    databaseService = module.get<DatabaseService>(DatabaseService);
    storageProvider = module.get<IStorageProvider>('STORAGE_PROVIDER');
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('downloadFile', () => {
    it('should download file successfully', async () => {
      const mockFile = {
        id: 'test-id',
        originalName: 'test.pdf',
        storedName: 'stored-test.pdf',
        mimeType: 'application/pdf',
        size: 1024,
        uploadedAt: new Date(),
        downloadCount: 0,
      };

      const mockBuffer = Buffer.from('test content');
      const mockResponse = {
        setHeader: jest.fn(),
        send: jest.fn(),
      } as unknown as Response;

      (databaseService.getFileById as jest.Mock).mockReturnValue(mockFile);
      (storageProvider.getFile as jest.Mock).mockResolvedValue(mockBuffer);

      await service.downloadFile('test-id', mockResponse);

      expect(databaseService.getFileById).toHaveBeenCalledWith('test-id');
      expect(storageProvider.getFile).toHaveBeenCalledWith('stored-test.pdf');
      expect(databaseService.incrementDownloadCount).toHaveBeenCalledWith('test-id');
      expect(mockResponse.send).toHaveBeenCalledWith(mockBuffer);
    });
  });
});
