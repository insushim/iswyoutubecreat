// Unified image search across multiple free stock photo APIs

export interface ImageResult {
  id: string;
  source: 'unsplash' | 'pexels' | 'pixabay';
  url: string;
  thumbnailUrl: string;
  width: number;
  height: number;
  description?: string;
  photographer?: string;
  photographerUrl?: string;
  downloadUrl: string;
  license: string;
}

export interface SearchOptions {
  query: string;
  count?: number;
  orientation?: 'landscape' | 'portrait' | 'squarish';
  color?: string;
}

// Unsplash API
async function searchUnsplash(options: SearchOptions): Promise<ImageResult[]> {
  const apiKey = process.env.UNSPLASH_ACCESS_KEY;
  if (!apiKey) return [];

  const params = new URLSearchParams({
    query: options.query,
    per_page: String(options.count || 10),
    orientation: options.orientation || 'landscape',
  });

  try {
    const response = await fetch(
      `https://api.unsplash.com/search/photos?${params}`,
      {
        headers: {
          Authorization: `Client-ID ${apiKey}`,
        },
      }
    );

    if (!response.ok) return [];

    const data = await response.json();
    return data.results.map((img: any) => ({
      id: img.id,
      source: 'unsplash' as const,
      url: img.urls.regular,
      thumbnailUrl: img.urls.thumb,
      width: img.width,
      height: img.height,
      description: img.description || img.alt_description,
      photographer: img.user.name,
      photographerUrl: img.user.links.html,
      downloadUrl: img.urls.full,
      license: 'Unsplash License',
    }));
  } catch {
    return [];
  }
}

// Pexels API
async function searchPexels(options: SearchOptions): Promise<ImageResult[]> {
  const apiKey = process.env.PEXELS_API_KEY;
  if (!apiKey) return [];

  const params = new URLSearchParams({
    query: options.query,
    per_page: String(options.count || 10),
    orientation: options.orientation || 'landscape',
  });

  try {
    const response = await fetch(
      `https://api.pexels.com/v1/search?${params}`,
      {
        headers: {
          Authorization: apiKey,
        },
      }
    );

    if (!response.ok) return [];

    const data = await response.json();
    return data.photos.map((img: any) => ({
      id: String(img.id),
      source: 'pexels' as const,
      url: img.src.large,
      thumbnailUrl: img.src.tiny,
      width: img.width,
      height: img.height,
      description: img.alt,
      photographer: img.photographer,
      photographerUrl: img.photographer_url,
      downloadUrl: img.src.original,
      license: 'Pexels License',
    }));
  } catch {
    return [];
  }
}

// Pixabay API
async function searchPixabay(options: SearchOptions): Promise<ImageResult[]> {
  const apiKey = process.env.PIXABAY_API_KEY;
  if (!apiKey) return [];

  const params = new URLSearchParams({
    key: apiKey,
    q: options.query,
    per_page: String(options.count || 10),
    orientation: options.orientation === 'squarish' ? 'all' : (options.orientation || 'horizontal'),
    image_type: 'photo',
    safesearch: 'true',
  });

  try {
    const response = await fetch(
      `https://pixabay.com/api/?${params}`
    );

    if (!response.ok) return [];

    const data = await response.json();
    return data.hits.map((img: any) => ({
      id: String(img.id),
      source: 'pixabay' as const,
      url: img.webformatURL,
      thumbnailUrl: img.previewURL,
      width: img.imageWidth,
      height: img.imageHeight,
      description: img.tags,
      photographer: img.user,
      photographerUrl: `https://pixabay.com/users/${img.user}-${img.user_id}/`,
      downloadUrl: img.largeImageURL,
      license: 'Pixabay License',
    }));
  } catch {
    return [];
  }
}

// Unified search across all sources
export async function searchImages(options: SearchOptions): Promise<ImageResult[]> {
  const countPerSource = Math.ceil((options.count || 10) / 3);

  const [unsplashResults, pexelsResults, pixabayResults] = await Promise.all([
    searchUnsplash({ ...options, count: countPerSource }),
    searchPexels({ ...options, count: countPerSource }),
    searchPixabay({ ...options, count: countPerSource }),
  ]);

  // Interleave results from different sources for variety
  const results: ImageResult[] = [];
  const maxLength = Math.max(
    unsplashResults.length,
    pexelsResults.length,
    pixabayResults.length
  );

  for (let i = 0; i < maxLength; i++) {
    if (unsplashResults[i]) results.push(unsplashResults[i]);
    if (pexelsResults[i]) results.push(pexelsResults[i]);
    if (pixabayResults[i]) results.push(pixabayResults[i]);
  }

  return results.slice(0, options.count || 10);
}

// Search with fallback keywords
export async function searchImagesWithFallback(
  primaryKeyword: string,
  fallbackKeywords: string[],
  options?: Partial<SearchOptions>
): Promise<ImageResult[]> {
  let results = await searchImages({
    query: primaryKeyword,
    count: options?.count || 5,
    orientation: options?.orientation,
  });

  // If not enough results, try fallback keywords
  if (results.length < (options?.count || 5)) {
    for (const fallback of fallbackKeywords) {
      const additionalResults = await searchImages({
        query: fallback,
        count: (options?.count || 5) - results.length,
        orientation: options?.orientation,
      });
      results = [...results, ...additionalResults];
      if (results.length >= (options?.count || 5)) break;
    }
  }

  return results;
}

// Get image for specific script section
export async function getImagesForSection(
  imagePrompt: string,
  sectionDuration: number,
  imagesPerSection: number = 3
): Promise<ImageResult[]> {
  // Each image shown for approximately sectionDuration/imagesPerSection seconds
  const keywords = imagePrompt.split(',').map(k => k.trim());
  const primaryKeyword = keywords[0];
  const fallbackKeywords = keywords.slice(1);

  return searchImagesWithFallback(primaryKeyword, fallbackKeywords, {
    count: imagesPerSection,
    orientation: 'landscape',
  });
}
