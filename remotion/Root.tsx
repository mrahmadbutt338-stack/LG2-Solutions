import { Composition, registerRoot } from "remotion";
import { LogitrixPromoVideo } from "./LogitrixPromoVideo";
import "./style.css";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="LogitrixPromo"
        component={LogitrixPromoVideo}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1080}
      />
    </>
  );
};

registerRoot(RemotionRoot);
