#!/bin/bash

echo "Starting File Sharing Application..."

export UPLOAD_SERVICE_PORT=3001
export DOWNLOAD_SERVICE_PORT=3002
export FILE_MANAGEMENT_PORT=3003
export DB_PATH=./fileshare.db
export UPLOAD_DIR=./uploads
export DOWNLOAD_SERVICE_URL=http://localhost:3002

mkdir -p uploads

echo "Starting Upload Service on port 3001..."
cd apps/upload-service && pnpm dev &
UPLOAD_PID=$!

sleep 3

echo "Starting Download Service on port 3002..."
cd ../download-service && pnpm dev &
DOWNLOAD_PID=$!

sleep 3

echo "Starting File Management Service on port 3003..."
cd ../file-management-service && pnpm dev &
MGMT_PID=$!

sleep 3

echo "Starting Frontend on port 5000..."
cd ../frontend && pnpm dev &
FRONTEND_PID=$!

echo "All services started!"
echo "Upload Service PID: $UPLOAD_PID"
echo "Download Service PID: $DOWNLOAD_PID"
echo "File Management Service PID: $MGMT_PID"
echo "Frontend PID: $FRONTEND_PID"

wait
