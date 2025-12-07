import { Composition } from "remotion";
import { MainVideo, MainVideoProps } from "./compositions/MainVideo";
import { ShortsVideo, ShortsVideoProps } from "./compositions/ShortsVideo";

const defaultMainVideoProps: MainVideoProps = {
  title: "샘플 영상 제목",
  sections: [],
  voiceUrl: "",
  bgmUrl: "",
  style: "educational",
};

const defaultShortsVideoProps: ShortsVideoProps = {
  title: "샘플 숏츠 제목",
  script: "",
  voiceUrl: "",
  bgmUrl: "",
};

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="MainVideo"
        component={MainVideo as unknown as React.FC<Record<string, unknown>>}
        durationInFrames={30 * 60 * 5} // 5 minutes at 30fps
        fps={30}
        width={1920}
        height={1080}
        defaultProps={defaultMainVideoProps as unknown as Record<string, unknown>}
      />
      <Composition
        id="ShortsVideo"
        component={ShortsVideo as unknown as React.FC<Record<string, unknown>>}
        durationInFrames={30 * 60} // 60 seconds at 30fps
        fps={30}
        width={1080}
        height={1920}
        defaultProps={defaultShortsVideoProps as unknown as Record<string, unknown>}
      />
    </>
  );
};
