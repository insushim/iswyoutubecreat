import { AbsoluteFill, useCurrentFrame, interpolate, useVideoConfig } from "remotion";

interface SubtitlesProps {
  text: string;
  keywords?: string[];
  duration: number;
  style?: "clean" | "bold" | "numbered" | "cinematic";
  primaryColor?: string;
}

export const Subtitles: React.FC<SubtitlesProps> = ({
  text,
  keywords = [],
  duration,
  style = "clean",
  primaryColor = "#667EEA",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Split text into words for animation
  const words = text.split(" ");
  const wordsPerBatch = 8; // Show 8 words at a time
  const framesPerBatch = Math.floor(duration / Math.ceil(words.length / wordsPerBatch));

  const currentBatchIndex = Math.floor(frame / framesPerBatch);
  const startWordIndex = currentBatchIndex * wordsPerBatch;
  const endWordIndex = Math.min(startWordIndex + wordsPerBatch, words.length);
  const currentWords = words.slice(startWordIndex, endWordIndex);

  const batchFrame = frame % framesPerBatch;
  const opacity = interpolate(
    batchFrame,
    [0, fps * 0.2, framesPerBatch - fps * 0.2, framesPerBatch],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const styleConfigs = {
    clean: {
      fontSize: 42,
      fontWeight: 600,
      backgroundColor: "rgba(0, 0, 0, 0.7)",
      padding: "16px 32px",
      borderRadius: "12px",
    },
    bold: {
      fontSize: 52,
      fontWeight: 900,
      backgroundColor: "rgba(0, 0, 0, 0.8)",
      padding: "20px 40px",
      borderRadius: "8px",
    },
    numbered: {
      fontSize: 40,
      fontWeight: 600,
      backgroundColor: "rgba(0, 0, 0, 0.75)",
      padding: "16px 32px",
      borderRadius: "16px",
    },
    cinematic: {
      fontSize: 36,
      fontWeight: 500,
      backgroundColor: "transparent",
      padding: "0",
      borderRadius: "0",
      letterSpacing: "2px",
    },
  };

  const config = styleConfigs[style];

  // Highlight keywords
  const renderWord = (word: string, index: number) => {
    const isKeyword = keywords.some((kw) =>
      word.toLowerCase().includes(kw.toLowerCase())
    );

    const wordOpacity = interpolate(
      batchFrame,
      [fps * 0.1 + index * 2, fps * 0.2 + index * 2],
      [0, 1],
      { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
    );

    return (
      <span
        key={index}
        style={{
          color: isKeyword ? primaryColor : "#ffffff",
          fontWeight: isKeyword ? 900 : config.fontWeight,
          opacity: wordOpacity,
          marginRight: "8px",
          textShadow: isKeyword
            ? `0 0 20px ${primaryColor}80`
            : "0 2px 4px rgba(0,0,0,0.5)",
        }}
      >
        {word}
      </span>
    );
  };

  return (
    <AbsoluteFill
      style={{
        justifyContent: "flex-end",
        alignItems: "center",
        paddingBottom: 80,
      }}
    >
      <div
        style={{
          ...config,
          opacity,
          color: "#ffffff",
          textAlign: "center",
          maxWidth: "90%",
          lineHeight: 1.5,
        }}
      >
        {currentWords.map(renderWord)}
      </div>
    </AbsoluteFill>
  );
};
