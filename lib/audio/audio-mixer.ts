// Audio mixing utilities for combining narration with background music

export interface AudioTrack {
  id: string;
  type: 'narration' | 'bgm' | 'sfx';
  startTime: number; // in seconds
  duration: number;
  volume: number; // 0 to 1
  fadeIn?: number; // fade in duration in seconds
  fadeOut?: number; // fade out duration in seconds
  url?: string;
  buffer?: ArrayBuffer;
}

export interface MixedAudioConfig {
  totalDuration: number;
  tracks: AudioTrack[];
  outputFormat: 'mp3' | 'wav';
  sampleRate: number;
}

// Generate FFmpeg filter complex for audio mixing
export function generateFFmpegMixFilter(config: MixedAudioConfig): string {
  const filters: string[] = [];
  const inputs: string[] = [];

  config.tracks.forEach((track, index) => {
    const inputLabel = `[${index}:a]`;
    let filterChain = inputLabel;

    // Apply volume
    if (track.volume !== 1) {
      filterChain += `volume=${track.volume}`;
      filters.push(`${inputLabel}volume=${track.volume}[v${index}]`);
      filterChain = `[v${index}]`;
    }

    // Apply fade in
    if (track.fadeIn) {
      const fadeFilter = `afade=t=in:st=${track.startTime}:d=${track.fadeIn}`;
      filters.push(`${filterChain}${fadeFilter}[fi${index}]`);
      filterChain = `[fi${index}]`;
    }

    // Apply fade out
    if (track.fadeOut) {
      const fadeOutStart = track.startTime + track.duration - track.fadeOut;
      const fadeFilter = `afade=t=out:st=${fadeOutStart}:d=${track.fadeOut}`;
      filters.push(`${filterChain}${fadeFilter}[fo${index}]`);
      filterChain = `[fo${index}]`;
    }

    // Apply delay for start time
    if (track.startTime > 0) {
      const delayMs = Math.round(track.startTime * 1000);
      filters.push(`${filterChain}adelay=${delayMs}|${delayMs}[d${index}]`);
      filterChain = `[d${index}]`;
    }

    inputs.push(filterChain);
  });

  // Mix all inputs together
  const mixInputs = inputs.join('');
  filters.push(`${mixInputs}amix=inputs=${inputs.length}:duration=longest[out]`);

  return filters.join(';');
}

// Volume ducking configuration (lower BGM when narration plays)
export interface DuckingConfig {
  bgmBaseVolume: number; // Base volume for BGM (e.g., 0.15)
  bgmDuckedVolume: number; // Volume during narration (e.g., 0.08)
  duckingAttack: number; // Time to lower volume (seconds)
  duckingRelease: number; // Time to restore volume (seconds)
}

export function generateDuckingFilter(
  narrationTrack: AudioTrack,
  bgmTrack: AudioTrack,
  config: DuckingConfig
): string {
  // Use sidechain compression for ducking
  return `[0:a]asplit[sc][mix];[1:a][sc]sidechaincompress=threshold=0.1:ratio=4:attack=${config.duckingAttack}:release=${config.duckingRelease}[ducked];[mix][ducked]amix=inputs=2:duration=longest[out]`;
}

// Generate volume keyframes for dynamic volume control
export interface VolumeKeyframe {
  time: number; // in seconds
  volume: number; // 0 to 1
}

export function generateVolumeKeyframes(
  narrationTimings: { start: number; end: number }[],
  bgmConfig: DuckingConfig
): VolumeKeyframe[] {
  const keyframes: VolumeKeyframe[] = [];

  // Start with base volume
  keyframes.push({ time: 0, volume: bgmConfig.bgmBaseVolume });

  for (const timing of narrationTimings) {
    // Duck before narration starts
    keyframes.push({
      time: Math.max(0, timing.start - bgmConfig.duckingAttack),
      volume: bgmConfig.bgmBaseVolume,
    });
    keyframes.push({
      time: timing.start,
      volume: bgmConfig.bgmDuckedVolume,
    });

    // Restore after narration ends
    keyframes.push({
      time: timing.end,
      volume: bgmConfig.bgmDuckedVolume,
    });
    keyframes.push({
      time: timing.end + bgmConfig.duckingRelease,
      volume: bgmConfig.bgmBaseVolume,
    });
  }

  return keyframes;
}

// Convert volume keyframes to FFmpeg volume filter expression
export function keyframesToFFmpegVolume(keyframes: VolumeKeyframe[]): string {
  if (keyframes.length === 0) return 'volume=1';
  if (keyframes.length === 1) return `volume=${keyframes[0].volume}`;

  const expressions: string[] = [];

  for (let i = 0; i < keyframes.length - 1; i++) {
    const current = keyframes[i];
    const next = keyframes[i + 1];

    // Linear interpolation between keyframes
    expressions.push(
      `if(between(t,${current.time},${next.time}),${current.volume}+(${next.volume}-${current.volume})*(t-${current.time})/(${next.time}-${current.time}))`
    );
  }

  // After last keyframe, keep that volume
  const last = keyframes[keyframes.length - 1];
  expressions.push(`if(gte(t,${last.time}),${last.volume})`);

  return `volume='${expressions.join(':')}':eval=frame`;
}
