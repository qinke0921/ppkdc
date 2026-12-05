import React from 'react';
import { AbsoluteFill, Sequence, interpolate, useCurrentFrame } from 'remotion';
import { Sample } from './Sample';
import { Awards } from './Awards';
import { LineChanges } from './LineChanges';
import { WeekRecap, WeekRecapProps } from './WeekRecap';
import { EndCard } from './EndCard';
import dataRaw from './highlight.json';

const data = dataRaw as unknown as { weeks: WeekRecapProps[] };
const weeks = data.weeks;

const INTRO = 180;
const AWARDS = 300;
const LINES = 360;
const WEEK = 120;
const END = 120;

const Fade: React.FC<{ d: number; children: React.ReactNode }> = ({ d, children }) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [0, 9, d - 9, d], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return <AbsoluteFill style={{ opacity: o }}>{children}</AbsoluteFill>;
};

export const Highlight: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: '#05060F' }}>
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

      <Sequence from={INTRO + AWARDS + LINES + weeks.length * WEEK} durationInFrames={END}>
        <Fade d={END}><EndCard /></Fade>
      </Sequence>
    </AbsoluteFill>
  );
};
