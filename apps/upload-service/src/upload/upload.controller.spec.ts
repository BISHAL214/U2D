import { Test, TestingModule } from '@nestjs/testing';
import { UploadController } from './upload.controller';
import { UploadService } from './upload.service';
import { BadRequestException } from '@nestjs/common';

describe('UploadController', () => {
  let controller: UploadController;
  let service: UploadService;

  const mockUploadService = {
    uploadFile: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UploadController],
      providers: [
        {
          provide: UploadService,
          useValue: mockUploadService,
        },
      ],
    }).compile();

    controller = module.get<UploadController>(UploadController);
    service = module.get<UploadService>(UploadService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('uploadFile', () => {
    it('should throw BadRequestException when no file is provided', async () => {
      await expect(controller.uploadFile(undefined as any)).rejects.toThrow(
        BadRequestException,
      );
    });

    it('should return upload response when file is provided', async () => {
      const mockFile: Express.Multer.File = {
        fieldname: 'file',
        originalname: 'test.pdf',
        encoding: '7bit',
        mimetype: 'application/pdf',
        buffer: Buffer.from('test'),
        size: 1024,
      } as Express.Multer.File;

      const mockResponse = {
        fileId: '123',
        originalName: 'test.pdf',
        size: 1024,
        uploadedAt: new Date().toISOString(),
        message: 'File uploaded successfully',
      };

      mockUploadService.uploadFile.mockResolvedValue(mockResponse);

      const result = await controller.uploadFile(mockFile);

      expect(result).toEqual(mockResponse);
      expect(service.uploadFile).toHaveBeenCalledWith(mockFile);
    });
  });
});
