import { Client } from "@upstash/qstash";

// Initialize QStash client
const qstash = new Client({
  token: process.env.QSTASH_TOKEN || "",
});

const APP_URL = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

// Queue types
export type QueueJobType =
  | "generate-script"
  | "generate-audio"
  | "search-images"
  | "render-video"
  | "upload-video"
  | "batch-process";

export interface QueueJob<T = unknown> {
  id: string;
  type: QueueJobType;
  data: T;
  priority?: number;
  retries?: number;
  delay?: number;
  createdAt: string;
}

// Job data types
export interface ScriptGenerationData {
  videoId: string;
  topic: string;
  category: string;
  subcategory: string;
  template: string;
  platform: string;
}

export interface AudioGenerationData {
  videoId: string;
  script: string;
  voiceId: string;
  speed?: number;
  pitch?: number;
}

export interface ImageSearchData {
  videoId: string;
  sections: Array<{
    text: string;
    imagePrompt: string;
    duration: number;
  }>;
}

export interface VideoRenderData {
  videoId: string;
  composition: "main" | "shorts";
  resolution: "720p" | "1080p" | "4k";
  fps: number;
}

export interface VideoUploadData {
  videoId: string;
  platform: "youtube" | "tiktok" | "instagram";
  title: string;
  description: string;
  tags: string[];
  scheduledAt?: string;
}

export interface BatchProcessData {
  batchId: string;
  items: Array<{
    topic: string;
    category: string;
    subcategory: string;
  }>;
}

// API endpoints for each job type
const JOB_ENDPOINTS: Record<QueueJobType, string> = {
  "generate-script": "/api/queue/generate-script",
  "generate-audio": "/api/queue/generate-audio",
  "search-images": "/api/queue/search-images",
  "render-video": "/api/queue/render-video",
  "upload-video": "/api/queue/upload-video",
  "batch-process": "/api/queue/batch-process",
};

// Enqueue a job
export async function enqueueJob<T>(
  type: QueueJobType,
  data: T,
  options?: {
    delay?: number; // Delay in seconds
    retries?: number;
    priority?: number;
  }
): Promise<{ messageId: string; jobId: string } | null> {
  try {
    const jobId = `job-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
    const endpoint = `${APP_URL}${JOB_ENDPOINTS[type]}`;

    const job: QueueJob<T> = {
      id: jobId,
      type,
      data,
      priority: options?.priority || 0,
      retries: options?.retries || 3,
      createdAt: new Date().toISOString(),
    };

    const response = await qstash.publishJSON({
      url: endpoint,
      body: job,
      retries: options?.retries || 3,
      delay: options?.delay || 0,
    });

    return {
      messageId: response.messageId,
      jobId,
    };
  } catch (error) {
    console.error("Failed to enqueue job:", error);
    return null;
  }
}

// Enqueue script generation job
export async function enqueueScriptGeneration(
  data: ScriptGenerationData,
  options?: { delay?: number }
): Promise<{ messageId: string; jobId: string } | null> {
  return enqueueJob("generate-script", data, options);
}

// Enqueue audio generation job
export async function enqueueAudioGeneration(
  data: AudioGenerationData,
  options?: { delay?: number }
): Promise<{ messageId: string; jobId: string } | null> {
  return enqueueJob("generate-audio", data, options);
}

// Enqueue image search job
export async function enqueueImageSearch(
  data: ImageSearchData,
  options?: { delay?: number }
): Promise<{ messageId: string; jobId: string } | null> {
  return enqueueJob("search-images", data, options);
}

// Enqueue video render job
export async function enqueueVideoRender(
  data: VideoRenderData,
  options?: { delay?: number }
): Promise<{ messageId: string; jobId: string } | null> {
  return enqueueJob("render-video", data, options);
}

// Enqueue video upload job
export async function enqueueVideoUpload(
  data: VideoUploadData,
  options?: { delay?: number }
): Promise<{ messageId: string; jobId: string } | null> {
  return enqueueJob("upload-video", data, options);
}

// Enqueue batch processing job
export async function enqueueBatchProcess(
  data: BatchProcessData,
  options?: { delay?: number }
): Promise<{ messageId: string; jobId: string } | null> {
  return enqueueJob("batch-process", data, options);
}

// Create a complete video generation pipeline
export async function enqueueVideoGenerationPipeline(
  videoId: string,
  data: {
    topic: string;
    category: string;
    subcategory: string;
    template: string;
    platform: string;
    voiceId: string;
  }
): Promise<{ success: boolean; jobIds: string[] }> {
  const jobIds: string[] = [];

  // Step 1: Generate script
  const scriptJob = await enqueueScriptGeneration({
    videoId,
    topic: data.topic,
    category: data.category,
    subcategory: data.subcategory,
    template: data.template,
    platform: data.platform,
  });

  if (!scriptJob) {
    return { success: false, jobIds };
  }
  jobIds.push(scriptJob.jobId);

  // Note: Subsequent jobs will be triggered by webhooks
  // after each step completes

  return { success: true, jobIds };
}

// Schedule a job for later
export async function scheduleJob<T>(
  type: QueueJobType,
  data: T,
  scheduledAt: Date
): Promise<{ messageId: string; jobId: string } | null> {
  const now = new Date();
  const delaySeconds = Math.max(0, Math.floor((scheduledAt.getTime() - now.getTime()) / 1000));

  return enqueueJob(type, data, { delay: delaySeconds });
}

// Cancel a scheduled job
export async function cancelJob(messageId: string): Promise<boolean> {
  try {
    await qstash.messages.delete(messageId);
    return true;
  } catch (error) {
    console.error("Failed to cancel job:", error);
    return false;
  }
}

// Get job status
export async function getJobStatus(messageId: string): Promise<{
  state: string;
  createdAt: number;
  nextDelivery?: number;
} | null> {
  try {
    const message = await qstash.messages.get(messageId);
    // Use type assertion for QStash message properties
    const msg = message as { state?: string; createdAt?: number; nextDeliveryTime?: number };
    return {
      state: msg.state || "unknown",
      createdAt: msg.createdAt || Date.now(),
      nextDelivery: msg.nextDeliveryTime,
    };
  } catch (error) {
    console.error("Failed to get job status:", error);
    return null;
  }
}

// Verify QStash webhook signature
export function verifySignature(
  signature: string,
  body: string
): boolean {
  // In production, verify the signature using the QStash public key
  // For now, we'll trust the signature if the header is present
  return !!signature;
}

export default qstash;
