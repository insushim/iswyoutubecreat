import { AbsoluteFill, Img, useCurrentFrame, interpolate } from "remotion";

type KenBurnsPreset = "zoomIn" | "zoomOut" | "panLeft" | "panRight" | "panUp" | "panDown";

interface KenBurnsImageProps {
  src: string;
  duration: number;
  preset?: KenBurnsPreset;
}

const presetConfigs: Record<KenBurnsPreset, {
  startScale: number;
  endScale: number;
  startX: number;
  startY: number;
  endX: number;
  endY: number;
}> = {
  zoomIn: {
    startScale: 1,
    endScale: 1.3,
    startX: 0,
    startY: 0,
    endX: 0,
    endY: 0,
  },
  zoomOut: {
    startScale: 1.3,
    endScale: 1,
    startX: 0,
    startY: 0,
    endX: 0,
    endY: 0,
  },
  panLeft: {
    startScale: 1.2,
    endScale: 1.2,
    startX: 10,
    startY: 0,
    endX: -10,
    endY: 0,
  },
  panRight: {
    startScale: 1.2,
    endScale: 1.2,
    startX: -10,
    startY: 0,
    endX: 10,
    endY: 0,
  },
  panUp: {
    startScale: 1.2,
    endScale: 1.2,
    startX: 0,
    startY: 10,
    endX: 0,
    endY: -10,
  },
  panDown: {
    startScale: 1.2,
    endScale: 1.2,
    startX: 0,
    startY: -10,
    endX: 0,
    endY: 10,
  },
};

export const KenBurnsImage: React.FC<KenBurnsImageProps> = ({
  src,
  duration,
  preset = "zoomIn",
}) => {
  const frame = useCurrentFrame();
  const config = presetConfigs[preset];

  const progress = frame / duration;

  const scale = interpolate(progress, [0, 1], [config.startScale, config.endScale], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const translateX = interpolate(progress, [0, 1], [config.startX, config.endX], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const translateY = interpolate(progress, [0, 1], [config.startY, config.endY], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Fade in at start
  const opacity = interpolate(frame, [0, 15], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <Img
        src={src}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transform: `scale(${scale}) translate(${translateX}%, ${translateY}%)`,
          opacity,
        }}
      />
    </AbsoluteFill>
  );
};
