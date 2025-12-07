// Re-export from client.ts for compatibility
export {
  synthesizeSpeech,
  synthesizeLongText,
  base64ToBuffer,
  estimateTTSCost,
  type TTSRequest,
  type TTSResponse,
} from './client';
