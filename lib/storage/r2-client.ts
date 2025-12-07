import {
  S3Client,
  PutObjectCommand,
  GetObjectCommand,
  DeleteObjectCommand,
  ListObjectsV2Command,
  HeadObjectCommand,
} from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

// R2 configuration
const R2_ACCOUNT_ID = process.env.CLOUDFLARE_ACCOUNT_ID || "";
const R2_ACCESS_KEY_ID = process.env.R2_ACCESS_KEY_ID || "";
const R2_SECRET_ACCESS_KEY = process.env.R2_SECRET_ACCESS_KEY || "";
const R2_BUCKET_NAME = process.env.R2_BUCKET_NAME || "automotivator";
const R2_PUBLIC_URL = process.env.R2_PUBLIC_URL || "";

// Initialize S3 client for R2
const r2Client = new S3Client({
  region: "auto",
  endpoint: `https://${R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
  credentials: {
    accessKeyId: R2_ACCESS_KEY_ID,
    secretAccessKey: R2_SECRET_ACCESS_KEY,
  },
});

export interface UploadOptions {
  contentType?: string;
  metadata?: Record<string, string>;
  cacheControl?: string;
}

export interface StorageFile {
  key: string;
  size: number;
  lastModified: Date;
  etag?: string;
}

// Upload file to R2
export async function uploadFile(
  key: string,
  body: Buffer | Uint8Array | string,
  options: UploadOptions = {}
): Promise<string> {
  const command = new PutObjectCommand({
    Bucket: R2_BUCKET_NAME,
    Key: key,
    Body: body,
    ContentType: options.contentType || "application/octet-stream",
    Metadata: options.metadata,
    CacheControl: options.cacheControl || "public, max-age=31536000",
  });

  await r2Client.send(command);

  // Return public URL if configured, otherwise return key
  return R2_PUBLIC_URL ? `${R2_PUBLIC_URL}/${key}` : key;
}

// Upload video file
export async function uploadVideo(
  videoId: string,
  videoBuffer: Buffer,
  format: "mp4" | "webm" = "mp4"
): Promise<string> {
  const key = `videos/${videoId}.${format}`;
  return uploadFile(key, videoBuffer, {
    contentType: `video/${format}`,
    metadata: {
      videoId,
      uploadedAt: new Date().toISOString(),
    },
  });
}

// Upload thumbnail
export async function uploadThumbnail(
  videoId: string,
  imageBuffer: Buffer,
  format: "png" | "jpg" | "webp" = "jpg"
): Promise<string> {
  const key = `thumbnails/${videoId}.${format}`;
  return uploadFile(key, imageBuffer, {
    contentType: `image/${format === "jpg" ? "jpeg" : format}`,
    metadata: {
      videoId,
      type: "thumbnail",
    },
  });
}

// Upload audio file
export async function uploadAudio(
  audioId: string,
  audioBuffer: Buffer,
  format: "mp3" | "wav" = "mp3"
): Promise<string> {
  const key = `audio/${audioId}.${format}`;
  return uploadFile(key, audioBuffer, {
    contentType: format === "mp3" ? "audio/mpeg" : "audio/wav",
    metadata: {
      audioId,
      type: "narration",
    },
  });
}

// Get file from R2
export async function getFile(key: string): Promise<Buffer | null> {
  try {
    const command = new GetObjectCommand({
      Bucket: R2_BUCKET_NAME,
      Key: key,
    });

    const response = await r2Client.send(command);

    if (!response.Body) {
      return null;
    }

    // Convert stream to buffer
    const chunks: Uint8Array[] = [];
    for await (const chunk of response.Body as AsyncIterable<Uint8Array>) {
      chunks.push(chunk);
    }
    return Buffer.concat(chunks);
  } catch (error) {
    console.error("Failed to get file from R2:", error);
    return null;
  }
}

// Get file metadata
export async function getFileMetadata(key: string): Promise<{
  size: number;
  contentType?: string;
  lastModified?: Date;
  metadata?: Record<string, string>;
} | null> {
  try {
    const command = new HeadObjectCommand({
      Bucket: R2_BUCKET_NAME,
      Key: key,
    });

    const response = await r2Client.send(command);

    return {
      size: response.ContentLength || 0,
      contentType: response.ContentType,
      lastModified: response.LastModified,
      metadata: response.Metadata,
    };
  } catch (error) {
    return null;
  }
}

// Delete file from R2
export async function deleteFile(key: string): Promise<boolean> {
  try {
    const command = new DeleteObjectCommand({
      Bucket: R2_BUCKET_NAME,
      Key: key,
    });

    await r2Client.send(command);
    return true;
  } catch (error) {
    console.error("Failed to delete file from R2:", error);
    return false;
  }
}

// Delete video and associated files
export async function deleteVideoFiles(videoId: string): Promise<boolean> {
  const keys = [
    `videos/${videoId}.mp4`,
    `videos/${videoId}.webm`,
    `thumbnails/${videoId}.jpg`,
    `thumbnails/${videoId}.png`,
    `thumbnails/${videoId}.webp`,
    `audio/${videoId}.mp3`,
    `audio/${videoId}.wav`,
  ];

  const results = await Promise.allSettled(
    keys.map((key) => deleteFile(key))
  );

  // Return true if at least one deletion succeeded
  return results.some(
    (r) => r.status === "fulfilled" && r.value === true
  );
}

// List files in a prefix
export async function listFiles(
  prefix: string,
  maxKeys: number = 100
): Promise<StorageFile[]> {
  try {
    const command = new ListObjectsV2Command({
      Bucket: R2_BUCKET_NAME,
      Prefix: prefix,
      MaxKeys: maxKeys,
    });

    const response = await r2Client.send(command);

    return (response.Contents || []).map((item) => ({
      key: item.Key || "",
      size: item.Size || 0,
      lastModified: item.LastModified || new Date(),
      etag: item.ETag,
    }));
  } catch (error) {
    console.error("Failed to list files from R2:", error);
    return [];
  }
}

// Get pre-signed URL for upload
export async function getUploadUrl(
  key: string,
  expiresIn: number = 3600
): Promise<string> {
  const command = new PutObjectCommand({
    Bucket: R2_BUCKET_NAME,
    Key: key,
  });

  return getSignedUrl(r2Client, command, { expiresIn });
}

// Get pre-signed URL for download
export async function getDownloadUrl(
  key: string,
  expiresIn: number = 3600
): Promise<string> {
  const command = new GetObjectCommand({
    Bucket: R2_BUCKET_NAME,
    Key: key,
  });

  return getSignedUrl(r2Client, command, { expiresIn });
}

// Get public URL
export function getPublicUrl(key: string): string {
  if (R2_PUBLIC_URL) {
    return `${R2_PUBLIC_URL}/${key}`;
  }
  return key;
}

// Calculate total storage usage
export async function getStorageUsage(): Promise<{
  totalBytes: number;
  fileCount: number;
  byCategory: Record<string, { bytes: number; count: number }>;
}> {
  const categories = ["videos", "thumbnails", "audio"];
  const byCategory: Record<string, { bytes: number; count: number }> = {};
  let totalBytes = 0;
  let fileCount = 0;

  for (const category of categories) {
    const files = await listFiles(`${category}/`, 1000);
    const categoryBytes = files.reduce((sum, f) => sum + f.size, 0);
    const categoryCount = files.length;

    byCategory[category] = { bytes: categoryBytes, count: categoryCount };
    totalBytes += categoryBytes;
    fileCount += categoryCount;
  }

  return { totalBytes, fileCount, byCategory };
}

export default r2Client;
