import React from 'react';
import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { Sample } from './Sample';
import { Awards } from './Awards';
import { LineChanges } from './LineChanges';
import { WeekRecap, WeekRecapProps } from './WeekRecap';
import { EndCard } from './EndCard';
import { Outlook } from './Outlook';
import dataRaw from './highlight.json';

const data = dataRaw as unknown as { weeks: WeekRecapProps[] };
const weeks = data.weeks;

const INTRO = 180;
const AWARDS = 330;
const LINES = 180;
const WEEK = 120;
const OUTLOOK = 300;
const END = 120;

const Fade: React.FC<{ d: number; children: React.ReactNode }> = ({ d, children }) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [0, 9, d - 9, d], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return <AbsoluteFill style={{ opacity: o }}>{children}</AbsoluteFill>;
};

const TOTAL = INTRO + AWARDS + LINES + weeks.length * WEEK + OUTLOOK + END;

export const Highlight: React.FC = () => {
  const frame = useCurrentFrame();
  const volume = interpolate(frame, [0, 30, TOTAL - 60, TOTAL], [0, 0.55, 0.55, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ background: '#05060F' }}>
      <Audio src={staticFile('bgm.mp3')} volume={volume} />
      <Sequence from={0} durationInFrames={INTRO}>
        <Fade d={INTRO}><Sample /></Fade>
      </Sequence>

      <Sequence from={INTRO} durationInFrames={AWARDS}>
        <Fade d={AWARDS}><Awards /></Fade>
      </Sequence>

      <Sequence from={INTRO + AWARDS} durationInFrames={LINES}>
        <Fade d={LINES}><LineChanges /></Fade>
      </Sequence>

      {weeks.map((w, i) => (
        <Sequence
          key={i}
          from={INTRO + AWARDS + LINES + i * WEEK}
          durationInFrames={WEEK}
        >
          <Fade d={WEEK}><WeekRecap {...w} /></Fade>
        </Sequence>
      ))}

      <Sequence from={INTRO + AWARDS + LINES + weeks.length * WEEK} durationInFrames={OUTLOOK}>
        <Fade d={OUTLOOK}><Outlook /></Fade>
      </Sequence>

      <Sequence from={INTRO + AWARDS + LINES + weeks.length * WEEK + OUTLOOK} durationInFrames={END}>
        <Fade d={END}><EndCard /></Fade>
      </Sequence>
    </AbsoluteFill>
  );
};
