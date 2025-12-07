// Thumbnail generation utilities

export interface ThumbnailConfig {
  width: number;
  height: number;
  backgroundColor: string;
  textColor: string;
  accentColor: string;
  font: string;
  style: 'bold' | 'minimal' | 'gradient' | 'dramatic';
}

export const THUMBNAIL_PRESETS: Record<string, ThumbnailConfig> = {
  youtube: {
    width: 1280,
    height: 720,
    backgroundColor: '#1a1a2e',
    textColor: '#ffffff',
    accentColor: '#e94560',
    font: 'Pretendard',
    style: 'bold',
  },
  shorts: {
    width: 1080,
    height: 1920,
    backgroundColor: '#0f0f1a',
    textColor: '#ffffff',
    accentColor: '#00d4ff',
    font: 'Black Han Sans',
    style: 'dramatic',
  },
};

export interface ThumbnailText {
  main: string;
  sub?: string;
}

export interface ThumbnailGenerationOptions {
  preset: 'youtube' | 'shorts';
  backgroundImage?: string;
  text: ThumbnailText;
  overlayOpacity?: number;
  textPosition?: 'center' | 'bottom' | 'top-left' | 'bottom-right';
}

// Generate CSS styles for thumbnail preview
export function generateThumbnailStyles(
  options: ThumbnailGenerationOptions
): Record<string, string> {
  const config = THUMBNAIL_PRESETS[options.preset];
  const { text, backgroundImage, overlayOpacity = 0.5, textPosition = 'center' } = options;

  const containerStyle: Record<string, string> = {
    width: `${config.width}px`,
    height: `${config.height}px`,
    position: 'relative',
    overflow: 'hidden',
    fontFamily: config.font,
  };

  const backgroundStyle: Record<string, string> = {
    position: 'absolute',
    inset: '0',
    backgroundColor: config.backgroundColor,
    ...(backgroundImage && {
      backgroundImage: `url(${backgroundImage})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
    }),
  };

  const overlayStyle: Record<string, string> = {
    position: 'absolute',
    inset: '0',
    backgroundColor: `rgba(0, 0, 0, ${overlayOpacity})`,
  };

  const textContainerPositions: Record<string, Record<string, string>> = {
    center: {
      position: 'absolute',
      top: '50%',
      left: '50%',
      transform: 'translate(-50%, -50%)',
      textAlign: 'center',
    },
    bottom: {
      position: 'absolute',
      bottom: '10%',
      left: '50%',
      transform: 'translateX(-50%)',
      textAlign: 'center',
    },
    'top-left': {
      position: 'absolute',
      top: '10%',
      left: '10%',
      textAlign: 'left',
    },
    'bottom-right': {
      position: 'absolute',
      bottom: '10%',
      right: '10%',
      textAlign: 'right',
    },
  };

  const mainTextStyle: Record<string, string> = {
    fontSize: config.style === 'bold' ? '72px' : '56px',
    fontWeight: 'bold',
    color: config.textColor,
    textShadow: '2px 2px 8px rgba(0,0,0,0.8)',
    lineHeight: '1.2',
    maxWidth: '80%',
  };

  const subTextStyle: Record<string, string> = {
    fontSize: '36px',
    fontWeight: '600',
    color: config.accentColor,
    marginTop: '16px',
    textShadow: '1px 1px 4px rgba(0,0,0,0.6)',
  };

  return {
    container: Object.entries(containerStyle)
      .map(([k, v]) => `${k.replace(/([A-Z])/g, '-$1').toLowerCase()}: ${v}`)
      .join('; '),
    background: Object.entries(backgroundStyle)
      .map(([k, v]) => `${k.replace(/([A-Z])/g, '-$1').toLowerCase()}: ${v}`)
      .join('; '),
    overlay: Object.entries(overlayStyle)
      .map(([k, v]) => `${k.replace(/([A-Z])/g, '-$1').toLowerCase()}: ${v}`)
      .join('; '),
    textContainer: Object.entries(textContainerPositions[textPosition])
      .map(([k, v]) => `${k.replace(/([A-Z])/g, '-$1').toLowerCase()}: ${v}`)
      .join('; '),
    mainText: Object.entries(mainTextStyle)
      .map(([k, v]) => `${k.replace(/([A-Z])/g, '-$1').toLowerCase()}: ${v}`)
      .join('; '),
    subText: Object.entries(subTextStyle)
      .map(([k, v]) => `${k.replace(/([A-Z])/g, '-$1').toLowerCase()}: ${v}`)
      .join('; '),
  };
}

// Generate thumbnail HTML for server-side rendering
export function generateThumbnailHTML(options: ThumbnailGenerationOptions): string {
  const config = THUMBNAIL_PRESETS[options.preset];
  const { text, backgroundImage, overlayOpacity = 0.5 } = options;

  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <style>
    @import url('https://cdn.jsdelivr.net/gh/orioncactus/pretendard/dist/web/static/pretendard.css');

    * { margin: 0; padding: 0; box-sizing: border-box; }

    .container {
      width: ${config.width}px;
      height: ${config.height}px;
      position: relative;
      overflow: hidden;
      font-family: '${config.font}', -apple-system, sans-serif;
    }

    .background {
      position: absolute;
      inset: 0;
      background-color: ${config.backgroundColor};
      ${backgroundImage ? `background-image: url('${backgroundImage}');` : ''}
      background-size: cover;
      background-position: center;
    }

    .overlay {
      position: absolute;
      inset: 0;
      background: linear-gradient(
        135deg,
        rgba(0, 0, 0, ${overlayOpacity + 0.2}) 0%,
        rgba(0, 0, 0, ${overlayOpacity}) 50%,
        rgba(0, 0, 0, ${overlayOpacity + 0.1}) 100%
      );
    }

    .text-container {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      text-align: center;
      width: 90%;
    }

    .main-text {
      font-size: ${config.style === 'bold' ? '72px' : '56px'};
      font-weight: 900;
      color: ${config.textColor};
      text-shadow:
        3px 3px 0px ${config.accentColor},
        6px 6px 15px rgba(0, 0, 0, 0.8);
      line-height: 1.1;
      letter-spacing: -2px;
    }

    .sub-text {
      font-size: 36px;
      font-weight: 700;
      color: ${config.accentColor};
      margin-top: 20px;
      text-shadow: 2px 2px 8px rgba(0, 0, 0, 0.6);
    }

    .accent-bar {
      width: 120px;
      height: 6px;
      background: ${config.accentColor};
      margin: 20px auto;
      border-radius: 3px;
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="background"></div>
    <div class="overlay"></div>
    <div class="text-container">
      <div class="main-text">${text.main}</div>
      ${text.sub ? `<div class="accent-bar"></div><div class="sub-text">${text.sub}</div>` : ''}
    </div>
  </div>
</body>
</html>
  `.trim();
}

// Analyze thumbnail quality based on text and composition
export function analyzeThumbnailQuality(options: ThumbnailGenerationOptions): {
  score: number;
  suggestions: string[];
} {
  const suggestions: string[] = [];
  let score = 100;

  // Check main text length
  if (options.text.main.length > 30) {
    score -= 20;
    suggestions.push('메인 텍스트가 너무 깁니다. 15-30자 이내로 줄여주세요.');
  } else if (options.text.main.length < 5) {
    score -= 10;
    suggestions.push('메인 텍스트가 너무 짧습니다. 좀 더 구체적으로 작성해주세요.');
  }

  // Check if background image is present
  if (!options.backgroundImage) {
    score -= 15;
    suggestions.push('배경 이미지를 추가하면 클릭률이 높아집니다.');
  }

  // Check sub text
  if (options.text.sub && options.text.sub.length > 20) {
    score -= 10;
    suggestions.push('서브 텍스트가 너무 깁니다. 10-20자 이내로 줄여주세요.');
  }

  return { score, suggestions };
}
