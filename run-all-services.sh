#!/bin/bash

# Start all microservices in the background
echo "Starting all services..."

# Upload Service
UPLOAD_SERVICE_PORT=3001 DB_PATH=./fileshare.db UPLOAD_DIR=./uploads pnpm --filter "@fileshare/upload-service" dev &

# Download Service  
DOWNLOAD_SERVICE_PORT=3002 DB_PATH=./fileshare.db UPLOAD_DIR=./uploads pnpm --filter "@fileshare/download-service" dev &

# File Management Service
FILE_MANAGEMENT_PORT=3003 DB_PATH=./fileshare.db UPLOAD_DIR=./uploads DOWNLOAD_SERVICE_URL=http://localhost:3002 pnpm --filter "@fileshare/file-management-service" dev &

# Wait for backend services to start
sleep 5

# Frontend (this will run in foreground and bind to port 5000)
NEXT_PUBLIC_UPLOAD_SERVICE_URL=http://localhost:3001 NEXT_PUBLIC_DOWNLOAD_SERVICE_URL=http://localhost:3002 NEXT_PUBLIC_FILE_MANAGEMENT_URL=http://localhost:3003 pnpm --filter "@fileshare/frontend" dev
