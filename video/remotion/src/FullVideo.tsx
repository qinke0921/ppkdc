import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { Sample } from './Sample';
import { WeekRecap, WeekRecapProps } from './WeekRecap';
import { EndCard } from './EndCard';
import weeksRaw from './weeks.json';

const weeks = weeksRaw as unknown as WeekRecapProps[];

const WEEK_FRAMES = 126;
const END_FRAMES = 120;
const INTRO_FRAMES = 180;

export const FullVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: '#05060F' }}>
      <Sequence durationInFrames={INTRO_FRAMES}>
        <Sample />
      </Sequence>

      {weeks.map((w, i) => (
        <Sequence key={i} from={INTRO_FRAMES + i * WEEK_FRAMES} durationInFrames={WEEK_FRAMES}>
          <WeekRecap {...w} />
        </Sequence>
      ))}

      <Sequence from={INTRO_FRAMES + weeks.length * WEEK_FRAMES} durationInFrames={END_FRAMES}>
        <EndCard />
      </Sequence>
    </AbsoluteFill>
  );
};
