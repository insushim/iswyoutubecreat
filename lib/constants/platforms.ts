export interface PlatformConfig {
  id: string;
  name: string;
  icon: string;
  aspectRatio: string;
  resolution: string;
  maxDuration: number; // seconds
  minDuration: number;
  features: string[];
}

export const PLATFORM_CONFIGS: Record<string, PlatformConfig> = {
  'youtube-regular': {
    id: 'youtube-regular',
    name: 'YouTube 일반',
    icon: '📺',
    aspectRatio: '16:9',
    resolution: '1920x1080',
    maxDuration: 600, // 10분
    minDuration: 180, // 3분
    features: ['chapters', 'endScreen', 'cards', 'seo'],
  },
  'youtube-shorts': {
    id: 'youtube-shorts',
    name: 'YouTube Shorts',
    icon: '📱',
    aspectRatio: '9:16',
    resolution: '1080x1920',
    maxDuration: 60,
    minDuration: 15,
    features: ['vertical', 'loop', 'music'],
  },
  tiktok: {
    id: 'tiktok',
    name: 'TikTok',
    icon: '🎵',
    aspectRatio: '9:16',
    resolution: '1080x1920',
    maxDuration: 180, // 3분
    minDuration: 15,
    features: ['trending-sounds', 'hashtags', 'duet'],
  },
  'instagram-reels': {
    id: 'instagram-reels',
    name: 'Instagram Reels',
    icon: '📸',
    aspectRatio: '9:16',
    resolution: '1080x1920',
    maxDuration: 90,
    minDuration: 15,
    features: ['cover-frame', 'hashtags', 'mentions'],
  },
  'instagram-feed': {
    id: 'instagram-feed',
    name: 'Instagram 피드',
    icon: '🖼️',
    aspectRatio: '1:1',
    resolution: '1080x1080',
    maxDuration: 60,
    minDuration: 3,
    features: ['square', 'carousel'],
  },
  'naver-clip': {
    id: 'naver-clip',
    name: 'Naver 클립',
    icon: '🇰🇷',
    aspectRatio: '9:16',
    resolution: '1080x1920',
    maxDuration: 60,
    minDuration: 15,
    features: ['vertical', 'korean-seo'],
  },
};

export const ALL_PLATFORMS = Object.values(PLATFORM_CONFIGS);

export const PLATFORM_GROUPS = {
  youtube: ['youtube-regular', 'youtube-shorts'],
  instagram: ['instagram-reels', 'instagram-feed'],
  tiktok: ['tiktok'],
  naver: ['naver-clip'],
};

export function getPlatformById(platformId: string): PlatformConfig | undefined {
  return PLATFORM_CONFIGS[platformId];
}

export function getPlatformsByGroup(group: keyof typeof PLATFORM_GROUPS): PlatformConfig[] {
  return PLATFORM_GROUPS[group].map(id => PLATFORM_CONFIGS[id]).filter(Boolean);
}

export function isVerticalPlatform(platformId: string): boolean {
  const platform = getPlatformById(platformId);
  return platform?.aspectRatio === '9:16';
}

export function getResolutionDimensions(resolution: string): { width: number; height: number } {
  const [width, height] = resolution.split('x').map(Number);
  return { width, height };
}

// Platform-specific optimization settings
export const PLATFORM_OPTIMIZATIONS: Record<string, Record<string, unknown>> = {
  'youtube-regular': {
    seo: true,
    chapters: true,
    endScreen: true,
    cards: true,
    thumbnail: {
      size: '1280x720',
      format: 'jpg',
    },
  },
  'youtube-shorts': {
    loop: true,
    verticalCaptions: true,
    hookFirst3Seconds: true,
  },
  tiktok: {
    trendingSounds: true,
    hashtags: true,
    hookFirst1Second: true,
    captionStyle: 'bold',
  },
  'instagram-reels': {
    coverFrame: true,
    hashtags: 30,
    mentions: true,
    captionStyle: 'clean',
  },
  'instagram-feed': {
    squareCrop: true,
    carousel: false,
  },
  'naver-clip': {
    koreanHashtags: true,
    localSeo: true,
  },
};
