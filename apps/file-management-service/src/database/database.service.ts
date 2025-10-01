import { Injectable, OnModuleInit } from '@nestjs/common';
import Database from 'better-sqlite3';
import * as path from 'path';
import { FileMetadata } from '@fileshare/shared-types';

@Injectable()
export class DatabaseService implements OnModuleInit {
  private db: Database.Database;

  constructor() {
    const dbPath = process.env.DB_PATH || path.join(process.cwd(), 'fileshare.db');
    this.db = new Database(dbPath);
  }

  onModuleInit() {
    this.initializeDatabase();
  }

  private initializeDatabase() {
    this.db.exec(`
      CREATE TABLE IF NOT EXISTS files (
        id TEXT PRIMARY KEY,
        originalName TEXT NOT NULL,
        storedName TEXT NOT NULL,
        mimeType TEXT NOT NULL,
        size INTEGER NOT NULL,
        uploadedAt TEXT NOT NULL,
        shareToken TEXT,
        downloadCount INTEGER DEFAULT 0
      )
    `);
  }

  insertFile(file: Omit<FileMetadata, 'downloadCount'>): void {
    const stmt = this.db.prepare(`
      INSERT INTO files (id, originalName, storedName, mimeType, size, uploadedAt, shareToken, downloadCount)
      VALUES (?, ?, ?, ?, ?, ?, ?, 0)
    `);

    stmt.run(
      file.id,
      file.originalName,
      file.storedName,
      file.mimeType,
      file.size,
      file.uploadedAt.toISOString(),
      file.shareToken || null,
    );
  }

  getFileById(id: string): FileMetadata | null {
    const stmt = this.db.prepare('SELECT * FROM files WHERE id = ?');
    const row = stmt.get(id) as any;

    if (!row) return null;

    return {
      id: row.id,
      originalName: row.originalName,
      storedName: row.storedName,
      mimeType: row.mimeType,
      size: row.size,
      uploadedAt: new Date(row.uploadedAt),
      shareToken: row.shareToken,
      downloadCount: row.downloadCount,
    };
  }

  getFileByShareToken(shareToken: string): FileMetadata | null {
    const stmt = this.db.prepare('SELECT * FROM files WHERE shareToken = ?');
    const row = stmt.get(shareToken) as any;

    if (!row) return null;

    return {
      id: row.id,
      originalName: row.originalName,
      storedName: row.storedName,
      mimeType: row.mimeType,
      size: row.size,
      uploadedAt: new Date(row.uploadedAt),
      shareToken: row.shareToken,
      downloadCount: row.downloadCount,
    };
  }

  getAllFiles(page = 1, pageSize = 20): { files: FileMetadata[]; total: number } {
    const offset = (page - 1) * pageSize;

    const countStmt = this.db.prepare('SELECT COUNT(*) as count FROM files');
    const { count } = countStmt.get() as any;

    const stmt = this.db.prepare(`
      SELECT * FROM files 
      ORDER BY uploadedAt DESC 
      LIMIT ? OFFSET ?
    `);
    const rows = stmt.all(pageSize, offset) as any[];

    const files = rows.map((row) => ({
      id: row.id,
      originalName: row.originalName,
      storedName: row.storedName,
      mimeType: row.mimeType,
      size: row.size,
      uploadedAt: new Date(row.uploadedAt),
      shareToken: row.shareToken,
      downloadCount: row.downloadCount,
    }));

    return { files, total: count };
  }

  updateShareToken(id: string, shareToken: string): void {
    const stmt = this.db.prepare('UPDATE files SET shareToken = ? WHERE id = ?');
    stmt.run(shareToken, id);
  }

  incrementDownloadCount(id: string): void {
    const stmt = this.db.prepare('UPDATE files SET downloadCount = downloadCount + 1 WHERE id = ?');
    stmt.run(id);
  }

  deleteFile(id: string): void {
    const stmt = this.db.prepare('DELETE FROM files WHERE id = ?');
    stmt.run(id);
  }

  close() {
    this.db.close();
  }
}
