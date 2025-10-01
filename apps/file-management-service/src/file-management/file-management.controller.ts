import {
  Controller,
  Get,
  Post,
  Delete,
  Param,
  Query,
  ParseIntPipe,
} from '@nestjs/common';
import { FileManagementService } from './file-management.service';
import { FileListDto, ShareLinkDto, FileMetadata } from '@fileshare/shared-types';

@Controller('files')
export class FileManagementController {
  constructor(private readonly fileManagementService: FileManagementService) {}

  @Get()
  listFiles(
    @Query('page', new ParseIntPipe({ optional: true })) page = 1,
    @Query('pageSize', new ParseIntPipe({ optional: true })) pageSize = 20,
  ): FileListDto {
    return this.fileManagementService.listFiles(page, pageSize);
  }

  @Get(':fileId')
  getFileInfo(@Param('fileId') fileId: string): FileMetadata {
    return this.fileManagementService.getFileInfo(fileId);
  }

  @Post(':fileId/share')
  generateShareLink(@Param('fileId') fileId: string): ShareLinkDto {
    return this.fileManagementService.generateShareLink(fileId);
  }

  @Delete(':fileId')
  async deleteFile(@Param('fileId') fileId: string): Promise<{ message: string }> {
    await this.fileManagementService.deleteFile(fileId);
    return { message: 'File deleted successfully' };
  }

  @Get('health')
  health() {
    return { status: 'ok', service: 'file-management-service' };
  }
}
