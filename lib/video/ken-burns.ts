// Ken Burns effect configuration for image animations

export interface KenBurnsConfig {
  startScale: number;
  endScale: number;
  startX: number; // -1 to 1, relative position
  startY: number;
  endX: number;
  endY: number;
  duration: number; // in frames
  easing: 'linear' | 'easeIn' | 'easeOut' | 'easeInOut';
}

export interface KenBurnsPreset {
  name: string;
  description: string;
  config: Omit<KenBurnsConfig, 'duration'>;
}

export const KEN_BURNS_PRESETS: Record<string, KenBurnsPreset> = {
  zoomIn: {
    name: '줌 인',
    description: '이미지가 점점 확대됩니다',
    config: {
      startScale: 1,
      endScale: 1.3,
      startX: 0,
      startY: 0,
      endX: 0,
      endY: 0,
      easing: 'easeInOut',
    },
  },
  zoomOut: {
    name: '줌 아웃',
    description: '이미지가 점점 축소됩니다',
    config: {
      startScale: 1.3,
      endScale: 1,
      startX: 0,
      startY: 0,
      endX: 0,
      endY: 0,
      easing: 'easeInOut',
    },
  },
  panLeft: {
    name: '왼쪽으로 이동',
    description: '이미지가 왼쪽으로 이동합니다',
    config: {
      startScale: 1.2,
      endScale: 1.2,
      startX: 0.2,
      startY: 0,
      endX: -0.2,
      endY: 0,
      easing: 'linear',
    },
  },
  panRight: {
    name: '오른쪽으로 이동',
    description: '이미지가 오른쪽으로 이동합니다',
    config: {
      startScale: 1.2,
      endScale: 1.2,
      startX: -0.2,
      startY: 0,
      endX: 0.2,
      endY: 0,
      easing: 'linear',
    },
  },
  panUp: {
    name: '위로 이동',
    description: '이미지가 위로 이동합니다',
    config: {
      startScale: 1.2,
      endScale: 1.2,
      startX: 0,
      startY: 0.2,
      endX: 0,
      endY: -0.2,
      easing: 'linear',
    },
  },
  panDown: {
    name: '아래로 이동',
    description: '이미지가 아래로 이동합니다',
    config: {
      startScale: 1.2,
      endScale: 1.2,
      startX: 0,
      startY: -0.2,
      endX: 0,
      endY: 0.2,
      easing: 'linear',
    },
  },
  zoomInTopLeft: {
    name: '좌상단으로 줌',
    description: '좌상단을 향해 줌인합니다',
    config: {
      startScale: 1,
      endScale: 1.4,
      startX: 0,
      startY: 0,
      endX: -0.3,
      endY: -0.3,
      easing: 'easeInOut',
    },
  },
  zoomInTopRight: {
    name: '우상단으로 줌',
    description: '우상단을 향해 줌인합니다',
    config: {
      startScale: 1,
      endScale: 1.4,
      startX: 0,
      startY: 0,
      endX: 0.3,
      endY: -0.3,
      easing: 'easeInOut',
    },
  },
  zoomInBottomLeft: {
    name: '좌하단으로 줌',
    description: '좌하단을 향해 줌인합니다',
    config: {
      startScale: 1,
      endScale: 1.4,
      startX: 0,
      startY: 0,
      endX: -0.3,
      endY: 0.3,
      easing: 'easeInOut',
    },
  },
  zoomInBottomRight: {
    name: '우하단으로 줌',
    description: '우하단을 향해 줌인합니다',
    config: {
      startScale: 1,
      endScale: 1.4,
      startX: 0,
      startY: 0,
      endX: 0.3,
      endY: 0.3,
      easing: 'easeInOut',
    },
  },
  zoomOutCenter: {
    name: '중앙에서 줌 아웃',
    description: '중앙에서 바깥으로 줌아웃합니다',
    config: {
      startScale: 1.5,
      endScale: 1,
      startX: 0,
      startY: 0,
      endX: 0,
      endY: 0,
      easing: 'easeOut',
    },
  },
  subtle: {
    name: '미세한 움직임',
    description: '아주 작은 움직임만 있습니다',
    config: {
      startScale: 1,
      endScale: 1.05,
      startX: 0,
      startY: 0,
      endX: 0,
      endY: 0,
      easing: 'linear',
    },
  },
};

// Get a random Ken Burns preset for variety
export function getRandomKenBurnsPreset(): KenBurnsPreset {
  const presetKeys = Object.keys(KEN_BURNS_PRESETS);
  const randomKey = presetKeys[Math.floor(Math.random() * presetKeys.length)];
  return KEN_BURNS_PRESETS[randomKey];
}

// Get Ken Burns presets for a sequence (ensures variety)
export function getKenBurnsSequence(count: number): KenBurnsPreset[] {
  const presetKeys = Object.keys(KEN_BURNS_PRESETS);
  const result: KenBurnsPreset[] = [];

  // Shuffle and ensure we don't repeat consecutively
  const shuffled = [...presetKeys].sort(() => Math.random() - 0.5);

  for (let i = 0; i < count; i++) {
    const presetKey = shuffled[i % shuffled.length];
    result.push(KEN_BURNS_PRESETS[presetKey]);
  }

  return result;
}

// Calculate interpolated values for a Ken Burns animation at a given progress
export function interpolateKenBurns(
  config: KenBurnsConfig,
  progress: number // 0 to 1
): { scale: number; x: number; y: number } {
  let easedProgress = progress;

  // Apply easing
  switch (config.easing) {
    case 'easeIn':
      easedProgress = progress * progress;
      break;
    case 'easeOut':
      easedProgress = 1 - (1 - progress) * (1 - progress);
      break;
    case 'easeInOut':
      easedProgress =
        progress < 0.5
          ? 2 * progress * progress
          : 1 - Math.pow(-2 * progress + 2, 2) / 2;
      break;
    default:
      easedProgress = progress;
  }

  return {
    scale: config.startScale + (config.endScale - config.startScale) * easedProgress,
    x: config.startX + (config.endX - config.startX) * easedProgress,
    y: config.startY + (config.endY - config.startY) * easedProgress,
  };
}

// Generate CSS transform for Ken Burns effect at a given frame
export function generateKenBurnsTransform(
  config: KenBurnsConfig,
  currentFrame: number
): string {
  const progress = Math.min(currentFrame / config.duration, 1);
  const { scale, x, y } = interpolateKenBurns(config, progress);

  const translateX = x * 100;
  const translateY = y * 100;

  return `scale(${scale}) translate(${translateX}%, ${translateY}%)`;
}
