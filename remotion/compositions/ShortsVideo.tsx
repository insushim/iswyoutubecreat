import { AbsoluteFill, Sequence, useCurrentFrame, useVideoConfig, Audio, interpolate, spring } from "remotion";
import { KenBurnsImage } from "../components/KenBurnsImage";

export interface ShortsVideoProps {
  title: string;
  script: string;
  voiceUrl: string;
  bgmUrl: string;
  images?: string[];
  keywords?: string[];
}

export const ShortsVideo: React.FC<ShortsVideoProps> = ({
  title,
  script,
  voiceUrl,
  bgmUrl,
  images = [],
  keywords = [],
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames, width, height } = useVideoConfig();

  // Split script into sentences for display
  const sentences = script.split(/[.!?]+/).filter(s => s.trim());
  const framesPerSentence = Math.floor(durationInFrames / Math.max(sentences.length, 1));

  // Animation helpers
  const titleOpacity = interpolate(frame, [0, fps * 0.5, fps * 2, fps * 2.5], [0, 1, 1, 0], {
    extrapolateRight: "clamp",
  });

  const titleScale = spring({
    frame,
    fps,
    config: {
      damping: 100,
      stiffness: 200,
      mass: 0.5,
    },
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#0a0a0f" }}>
      {/* Background gradient */}
      <AbsoluteFill
        style={{
          background: "linear-gradient(180deg, #1a1a2e 0%, #0a0a0f 50%, #1a1a2e 100%)",
        }}
      />

      {/* Background images with Ken Burns */}
      {images.map((img, index) => {
        const startFrame = index * Math.floor(durationInFrames / images.length);
        const duration = Math.floor(durationInFrames / images.length);
        return (
          <Sequence key={index} from={startFrame} durationInFrames={duration}>
            <KenBurnsImage
              src={img}
              duration={duration}
              preset={index % 2 === 0 ? "zoomIn" : "panUp"}
            />
            {/* Dark overlay */}
            <AbsoluteFill
              style={{
                background: "linear-gradient(0deg, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.3) 50%, rgba(0,0,0,0.6) 100%)",
              }}
            />
          </Sequence>
        );
      })}

      {/* Title (first 3 seconds) */}
      <Sequence from={0} durationInFrames={fps * 3}>
        <AbsoluteFill
          style={{
            justifyContent: "center",
            alignItems: "center",
            padding: 60,
          }}
        >
          <div
            style={{
              fontSize: 72,
              fontWeight: 900,
              color: "#ffffff",
              textAlign: "center",
              lineHeight: 1.2,
              opacity: titleOpacity,
              transform: `scale(${titleScale})`,
              textShadow: "0 4px 20px rgba(0,0,0,0.8), 0 0 60px rgba(102, 126, 234, 0.5)",
              letterSpacing: "-2px",
            }}
          >
            {title}
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* Script sentences */}
      {sentences.map((sentence, index) => {
        const startFrame = fps * 3 + index * framesPerSentence;
        const localFrame = frame - startFrame;

        const opacity = interpolate(
          localFrame,
          [0, fps * 0.3, framesPerSentence - fps * 0.3, framesPerSentence],
          [0, 1, 1, 0],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
        );

        const translateY = interpolate(
          localFrame,
          [0, fps * 0.3],
          [30, 0],
          { extrapolateRight: "clamp" }
        );

        // Highlight keywords
        let displayText = sentence.trim();
        keywords.forEach((keyword) => {
          const regex = new RegExp(`(${keyword})`, "gi");
          displayText = displayText.replace(
            regex,
            `<span style="color: #FFD700; font-weight: 900;">$1</span>`
          );
        });

        return (
          <Sequence
            key={index}
            from={startFrame}
            durationInFrames={framesPerSentence}
          >
            <AbsoluteFill
              style={{
                justifyContent: "flex-end",
                alignItems: "center",
                paddingBottom: 200,
                paddingLeft: 40,
                paddingRight: 40,
              }}
            >
              <div
                style={{
                  fontSize: 48,
                  fontWeight: 700,
                  color: "#ffffff",
                  textAlign: "center",
                  lineHeight: 1.4,
                  opacity,
                  transform: `translateY(${translateY}px)`,
                  textShadow: "0 2px 10px rgba(0,0,0,0.8)",
                  maxWidth: "90%",
                }}
                dangerouslySetInnerHTML={{ __html: displayText }}
              />
            </AbsoluteFill>
          </Sequence>
        );
      })}

      {/* CTA at the end */}
      <Sequence from={durationInFrames - fps * 3} durationInFrames={fps * 3}>
        <AbsoluteFill
          style={{
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <div
            style={{
              fontSize: 42,
              fontWeight: 700,
              color: "#FFD700",
              textAlign: "center",
              textShadow: "0 2px 10px rgba(0,0,0,0.8)",
            }}
          >
            팔로우하고 더 많은 팁 받아가세요!
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* Audio */}
      {voiceUrl && <Audio src={voiceUrl} volume={1} />}
      {bgmUrl && <Audio src={bgmUrl} volume={0.2} />}
    </AbsoluteFill>
  );
};
