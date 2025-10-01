import { Module } from '@nestjs/common';
import { UploadController } from './upload/upload.controller';
import { UploadService } from './upload/upload.service';
import { StorageModule } from './storage/storage.module';
import { DatabaseModule } from './database/database.module';

@Module({
  imports: [StorageModule, DatabaseModule],
  controllers: [UploadController],
  providers: [UploadService],
})
export class AppModule {}
