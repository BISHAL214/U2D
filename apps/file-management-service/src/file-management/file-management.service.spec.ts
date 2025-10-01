import { Test, TestingModule } from '@nestjs/testing';
import { FileManagementService } from './file-management.service';
import { DatabaseService } from '../database/database.service';
import { IStorageProvider } from '../storage/storage.interface';

describe('FileManagementService', () => {
  let service: FileManagementService;
  let databaseService: DatabaseService;

  const mockStorageProvider: IStorageProvider = {
    saveFile: jest.fn(),
    getFile: jest.fn(),
    deleteFile: jest.fn(),
    fileExists: jest.fn(),
  };

  const mockDatabaseService = {
    getFileById: jest.fn(),
    getAllFiles: jest.fn(),
    updateShareToken: jest.fn(),
    deleteFile: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        FileManagementService,
        {
          provide: DatabaseService,
          useValue: mockDatabaseService,
        },
        {
          provide: 'STORAGE_PROVIDER',
          useValue: mockStorageProvider,
        },
      ],
    }).compile();

    service = module.get<FileManagementService>(FileManagementService);
    databaseService = module.get<DatabaseService>(DatabaseService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('listFiles', () => {
    it('should return paginated file list', () => {
      const mockFiles = [
        {
          id: '1',
          originalName: 'test1.pdf',
          storedName: 'stored-1.pdf',
          mimeType: 'application/pdf',
          size: 1024,
          uploadedAt: new Date(),
          downloadCount: 0,
        },
      ];

      (databaseService.getAllFiles as jest.Mock).mockReturnValue({
        files: mockFiles,
        total: 1,
      });

      const result = service.listFiles(1, 20);

      expect(result).toEqual({
        files: mockFiles,
        total: 1,
        page: 1,
        pageSize: 20,
      });
    });
  });

  describe('generateShareLink', () => {
    it('should generate share link for file', () => {
      const mockFile = {
        id: 'test-id',
        originalName: 'test.pdf',
        storedName: 'stored-test.pdf',
        mimeType: 'application/pdf',
        size: 1024,
        uploadedAt: new Date(),
        downloadCount: 0,
        shareToken: 'test-token',
      };

      (databaseService.getFileById as jest.Mock).mockReturnValue(mockFile);

      const result = service.generateShareLink('test-id');

      expect(result.fileId).toBe('test-id');
      expect(result.shareToken).toBe('test-token');
      expect(result.shareUrl).toContain('test-token');
    });
  });
});
