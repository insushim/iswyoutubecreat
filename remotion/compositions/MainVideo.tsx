import { AbsoluteFill, Sequence, useCurrentFrame, useVideoConfig, Audio, Img } from "remotion";
import { KenBurnsImage } from "../components/KenBurnsImage";
import { AnimatedText } from "../components/AnimatedText";
import { Subtitles } from "../components/Subtitles";
import { ProgressBar } from "../components/ProgressBar";

export interface VideoSection {
  id: string;
  name: string;
  script: string;
  duration: number; // in frames
  startFrame: number;
  images: string[];
  keywords: string[];
}

export interface MainVideoProps {
  title: string;
  sections: VideoSection[];
  voiceUrl: string;
  bgmUrl: string;
  style: "educational" | "motivational" | "listicle" | "storytelling";
}

export const MainVideo: React.FC<MainVideoProps> = ({
  title,
  sections,
  voiceUrl,
  bgmUrl,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames, width, height } = useVideoConfig();

  // Calculate total duration from sections
  const totalFrames = sections.reduce((acc, s) => acc + s.duration, 0) || durationInFrames;

  // Style configurations
  const styleConfig = {
    educational: {
      primaryColor: "#667EEA",
      secondaryColor: "#764BA2",
      fontFamily: "Pretendard",
      subtitleStyle: "clean",
    },
    motivational: {
      primaryColor: "#F59E0B",
      secondaryColor: "#EF4444",
      fontFamily: "Black Han Sans",
      subtitleStyle: "bold",
    },
    listicle: {
      primaryColor: "#10B981",
      secondaryColor: "#3B82F6",
      fontFamily: "Pretendard",
      subtitleStyle: "numbered",
    },
    storytelling: {
      primaryColor: "#8B5CF6",
      secondaryColor: "#EC4899",
      fontFamily: "Pretendard",
      subtitleStyle: "cinematic",
    },
  };

  const config = styleConfig[style];

  return (
    <AbsoluteFill style={{ backgroundColor: "#0f0f1a" }}>
      {/* Background gradient */}
      <AbsoluteFill
        style={{
          background: `linear-gradient(135deg, ${config.primaryColor}20 0%, ${config.secondaryColor}20 100%)`,
        }}
      />

      {/* Sections */}
      {sections.map((section, sectionIndex) => {
        const sectionImages = section.images || [];
        const imagesPerSection = Math.max(sectionImages.length, 1);
        const framesPerImage = Math.floor(section.duration / imagesPerSection);

        return (
          <Sequence
            key={section.id}
            from={section.startFrame}
            durationInFrames={section.duration}
          >
            {/* Images with Ken Burns effect */}
            {sectionImages.map((imageUrl, imgIndex) => (
              <Sequence
                key={`${section.id}-img-${imgIndex}`}
                from={imgIndex * framesPerImage}
                durationInFrames={framesPerImage}
              >
                <KenBurnsImage
                  src={imageUrl}
                  duration={framesPerImage}
                  preset={imgIndex % 2 === 0 ? "zoomIn" : "zoomOut"}
                />
              </Sequence>
            ))}

            {/* Section title (for listicle style) */}
            {style === "listicle" && (
              <Sequence from={0} durationInFrames={fps * 2}>
                <AbsoluteFill
                  style={{
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <div
                    style={{
                      fontSize: 120,
                      fontWeight: "bold",
                      color: config.primaryColor,
                      textShadow: "0 0 40px rgba(0,0,0,0.5)",
                    }}
                  >
                    {sectionIndex + 1}
                  </div>
                </AbsoluteFill>
              </Sequence>
            )}

            {/* Subtitles */}
            <Subtitles
              text={section.script}
              keywords={section.keywords}
              duration={section.duration}
              style={config.subtitleStyle as any}
              primaryColor={config.primaryColor}
            />
          </Sequence>
        );
      })}

      {/* Progress bar */}
      <ProgressBar
        progress={frame / totalFrames}
        color={config.primaryColor}
      />

      {/* Audio tracks */}
      {voiceUrl && <Audio src={voiceUrl} volume={1} />}
      {bgmUrl && <Audio src={bgmUrl} volume={0.15} />}
    </AbsoluteFill>
  );
};
