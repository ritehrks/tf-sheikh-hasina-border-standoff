import React from "react";
import { Composition } from "remotion";
import { SheikhHasinaStandoff } from "./Composition";
import { TOTAL_FRAMES, VIDEO_FPS } from "./data/timeline";
import { LAYOUT } from "./theme/tokens";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="SheikhHasinaStandoff"
      component={SheikhHasinaStandoff}
      durationInFrames={TOTAL_FRAMES}
      fps={VIDEO_FPS}
      width={LAYOUT.width}
      height={LAYOUT.height}
    />
  );
};
