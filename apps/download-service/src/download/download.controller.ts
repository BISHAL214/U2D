import { Controller, Get, Param, Res } from '@nestjs/common';
import { DownloadService } from './download.service';
import { Response } from 'express';

@Controller()
export class DownloadController {
  constructor(private readonly downloadService: DownloadService) {}

  @Get('download/:fileId')
  async downloadFile(@Param('fileId') fileId: string, @Res() res: Response): Promise<void> {
    return this.downloadService.downloadFile(fileId, res);
  }

  @Get('download/share/:shareToken')
  async downloadByShareToken(
    @Param('shareToken') shareToken: string,
    @Res() res: Response,
  ): Promise<void> {
    return this.downloadService.downloadByShareToken(shareToken, res);
  }

  @Get('health')
  health() {
    return { status: 'ok', service: 'download-service' };
  }
}
