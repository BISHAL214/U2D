export interface IStorageProvider {
  saveFile(fileBuffer: Buffer, fileName: string): Promise<string>;
  getFile(fileName: string): Promise<Buffer>;
  deleteFile(fileName: string): Promise<void>;
  fileExists(fileName: string): Promise<boolean>;
}
