'use client';

import { useState } from 'react';
import { FileMetadata } from '@fileshare/shared-types';
import { FileShareApiClient } from '@fileshare/api-client';
import { formatFileSize } from '@fileshare/shared-utils';

interface FileListProps {
  files: FileMetadata[];
  apiClient: FileShareApiClient;
  onDelete: () => void;
}

export default function FileList({ files, apiClient, onDelete }: FileListProps) {
  const [shareLinks, setShareLinks] = useState<Record<string, string>>({});
  const [loadingShare, setLoadingShare] = useState<string | null>(null);
  const [loadingDelete, setLoadingDelete] = useState<string | null>(null);

  const handleShare = async (fileId: string) => {
    setLoadingShare(fileId);
    try {
      const result = await apiClient.generateShareLink(fileId);
      setShareLinks((prev) => ({ ...prev, [fileId]: result.shareUrl }));
    } catch (error) {
      console.error('Failed to generate share link:', error);
    } finally {
      setLoadingShare(null);
    }
  };

  const handleDownload = async (fileId: string, fileName: string) => {
    try {
      const blob = await apiClient.downloadFile(fileId);
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (error) {
      console.error('Failed to download file:', error);
    }
  };

  const handleDelete = async (fileId: string) => {
    if (!confirm('Are you sure you want to delete this file?')) return;

    setLoadingDelete(fileId);
    try {
      await apiClient.deleteFile(fileId);
      onDelete();
    } catch (error) {
      console.error('Failed to delete file:', error);
    } finally {
      setLoadingDelete(null);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  if (files.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500">
        No files uploaded yet. Upload your first file above!
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {files.map((file) => (
        <div
          key={file.id}
          className="border rounded-lg p-4 hover:shadow-md transition-shadow"
        >
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <h3 className="text-lg font-semibold">{file.originalName}</h3>
              <p className="text-sm text-gray-600">
                {formatFileSize(file.size)} • Uploaded {new Date(file.uploadedAt).toLocaleDateString()} • Downloads: {file.downloadCount}
              </p>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => handleDownload(file.id, file.originalName)}
                className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
              >
                Download
              </button>

              <button
                onClick={() => handleShare(file.id)}
                disabled={loadingShare === file.id}
                className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 disabled:bg-gray-300"
              >
                {loadingShare === file.id ? 'Loading...' : 'Share'}
              </button>

              <button
                onClick={() => handleDelete(file.id)}
                disabled={loadingDelete === file.id}
                className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 disabled:bg-gray-300"
              >
                {loadingDelete === file.id ? 'Deleting...' : 'Delete'}
              </button>
            </div>
          </div>

          {shareLinks[file.id] && (
            <div className="mt-4 p-3 bg-gray-100 rounded">
              <p className="text-sm font-semibold mb-1">Share Link:</p>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={shareLinks[file.id]}
                  readOnly
                  className="flex-1 px-3 py-1 border rounded text-sm"
                />
                <button
                  onClick={() => copyToClipboard(shareLinks[file.id])}
                  className="px-3 py-1 bg-gray-500 text-white rounded text-sm hover:bg-gray-600"
                >
                  Copy
                </button>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
