import React from 'react';
import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { IntroMaps, INTRO_LEN } from './IntroMaps';
import { Awards } from './Awards';
import { LineChanges } from './LineChanges';
import { WeekRecap, WeekRecapProps } from './WeekRecap';
import { EndCard } from './EndCard';
import { Outlook } from './Outlook';
import { MiniApp, MINIAPP_LEN } from './MiniApp';
import { BattleShowcase, BATTLE_LEN } from './BattleShowcase';
import dataRaw from './highlight.json';

const data = dataRaw as unknown as { weeks: WeekRecapProps[] };
const weeks = data.weeks;

const INTRO = INTRO_LEN;
const AWARDS = 200;
const LINES = 180;
const WEEK = 120;
const OUTLOOK = 200;
const END = 90;
const XFADE = 12;

const scenes: { node: React.ReactNode; d: number }[] = [
  { node: <IntroMaps />, d: INTRO },
  { node: <Awards />, d: AWARDS },
  { node: <LineChanges />, d: LINES },
  ...weeks.map((w, i) => ({ node: <WeekRecap key={i} {...w} />, d: WEEK })),
  { node: <BattleShowcase />, d: BATTLE_LEN },
  { node: <MiniApp />, d: MINIAPP_LEN },
  { node: <Outlook />, d: OUTLOOK },
  { node: <EndCard />, d: END },
];

export const Highlight: React.FC = () => {
  const frame = useCurrentFrame();

  let acc = 0;
  const starts = scenes.map((s, i) => {
    const st = acc;
    acc += s.d - (i < scenes.length - 1 ? XFADE : 0);
    return st;
  });
  const total = acc;

  const volume = interpolate(frame, [0, 30, total - 70, total], [0, 0.55, 0.55, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ background: '#05060F' }}>
      <Audio src={staticFile('bgm.mp3')} volume={volume} />

      {scenes.map((s, i) => (
        <Sequence key={i} from={starts[i]} durationInFrames={s.d}>
          <CrossFade d={s.d} first={i === 0} last={i === scenes.length - 1}>
            {s.node}
          </CrossFade>
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

const CrossFade: React.FC<{ d: number; first?: boolean; last?: boolean; children: React.ReactNode }> = ({
  d,
  first,
  last,
  children,
}) => {
  const f = useCurrentFrame();
  const inOp = first ? 1 : interpolate(f, [0, XFADE], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const outOp = last ? 1 : interpolate(f, [d - XFADE, d], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const scale = interpolate(f, [0, XFADE], [1.012, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return <AbsoluteFill style={{ opacity: Math.min(inOp, outOp), transform: `scale(${scale})` }}>{children}</AbsoluteFill>;
};
