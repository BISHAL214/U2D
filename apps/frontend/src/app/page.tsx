'use client';

import { useState, useEffect } from 'react';
import FileUpload from '@/components/FileUpload';
import FileList from '@/components/FileList';
import { FileShareApiClient } from '@fileshare/api-client';
import { FileMetadata } from '@fileshare/shared-types';

export default function Home() {
  const [files, setFiles] = useState<FileMetadata[]>([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);

  const apiClient = new FileShareApiClient({
    upload: process.env.NEXT_PUBLIC_UPLOAD_SERVICE_URL || 'http://localhost:3001',
    download: process.env.NEXT_PUBLIC_DOWNLOAD_SERVICE_URL || 'http://localhost:3002',
    fileManagement: process.env.NEXT_PUBLIC_FILE_MANAGEMENT_URL || 'http://localhost:3003',
  });

  const loadFiles = async () => {
    setLoading(true);
    try {
      const data = await apiClient.listFiles(page, 20);
      setFiles(data.files);
      setTotal(data.total);
    } catch (error) {
      console.error('Failed to load files:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadFiles();
  }, [page]);

  const handleUploadSuccess = () => {
    loadFiles();
  };

  return (
    <main className="min-h-screen p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 text-center">File Sharing Application</h1>
        
        <div className="mb-8">
          <FileUpload apiClient={apiClient} onUploadSuccess={handleUploadSuccess} />
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-4">My Files ({total})</h2>
          {loading ? (
            <div className="text-center py-8">Loading...</div>
          ) : (
            <FileList 
              files={files} 
              apiClient={apiClient} 
              onDelete={loadFiles} 
            />
          )}

          {total > 20 && (
            <div className="flex justify-center gap-4 mt-6">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className="px-4 py-2 bg-blue-500 text-white rounded disabled:bg-gray-300"
              >
                Previous
              </button>
              <span className="px-4 py-2">
                Page {page} of {Math.ceil(total / 20)}
              </span>
              <button
                onClick={() => setPage((p) => p + 1)}
                disabled={page >= Math.ceil(total / 20)}
                className="px-4 py-2 bg-blue-500 text-white rounded disabled:bg-gray-300"
              >
                Next
              </button>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
