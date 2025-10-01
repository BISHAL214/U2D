import { Module } from '@nestjs/common';
import { DownloadController } from './download/download.controller';
import { DownloadService } from './download/download.service';
import { StorageModule } from './storage/storage.module';
import { DatabaseModule } from './database/database.module';

@Module({
  imports: [StorageModule, DatabaseModule],
  controllers: [DownloadController],
  providers: [DownloadService],
})
export class AppModule {}
