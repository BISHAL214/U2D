'use client';

import { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { FileShareApiClient } from '@fileshare/api-client';
import { MAX_FILE_SIZE } from '@fileshare/shared-types';
import { formatFileSize } from '@fileshare/shared-utils';

interface FileUploadProps {
  apiClient: FileShareApiClient;
  onUploadSuccess: () => void;
}

export default function FileUpload({ apiClient, onUploadSuccess }: FileUploadProps) {
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const onDrop = useCallback(
    async (acceptedFiles: File[]) => {
      if (acceptedFiles.length === 0) return;

      const file = acceptedFiles[0];

      if (file.size > MAX_FILE_SIZE) {
        setError(`File size exceeds maximum allowed size of ${formatFileSize(MAX_FILE_SIZE)}`);
        return;
      }

      setUploading(true);
      setError(null);
      setProgress(0);

      try {
        await apiClient.uploadFile(file, (progress) => {
          setProgress(progress);
        });

        onUploadSuccess();
        setProgress(0);
      } catch (err: any) {
        setError(err.response?.data?.message || 'Upload failed');
      } finally {
        setUploading(false);
      }
    },
    [apiClient, onUploadSuccess],
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    maxFiles: 1,
    disabled: uploading,
  });

  return (
    <div className="w-full">
      <div
        {...getRootProps()}
        className={`border-2 border-dashed rounded-lg p-12 text-center cursor-pointer transition-colors ${
          isDragActive
            ? 'border-blue-500 bg-blue-50'
            : 'border-gray-300 hover:border-gray-400'
        } ${uploading ? 'opacity-50 cursor-not-allowed' : ''}`}
      >
        <input {...getInputProps()} />
        {uploading ? (
          <div>
            <p className="text-lg mb-2">Uploading... {progress}%</p>
            <div className="w-full bg-gray-200 rounded-full h-2.5">
              <div
                className="bg-blue-600 h-2.5 rounded-full transition-all"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>
        ) : isDragActive ? (
          <p className="text-lg">Drop the file here...</p>
        ) : (
          <div>
            <p className="text-lg mb-2">Drag & drop a file here, or click to select</p>
            <p className="text-sm text-gray-500">Maximum file size: 100MB</p>
          </div>
        )}
      </div>

      {error && (
        <div className="mt-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded">
          {error}
        </div>
      )}
    </div>
  );
}
