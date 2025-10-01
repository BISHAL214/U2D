import { Module } from '@nestjs/common';
import { FileManagementController } from './file-management/file-management.controller';
import { FileManagementService } from './file-management/file-management.service';
import { DatabaseModule } from './database/database.module';
import { StorageModule } from './storage/storage.module';

@Module({
  imports: [DatabaseModule, StorageModule],
  controllers: [FileManagementController],
  providers: [FileManagementService],
})
export class AppModule {}
