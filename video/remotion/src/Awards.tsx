import React from 'react';
import { AbsoluteFill, Audio, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import data from './highlight.json';

const CYAN = '#00E5FF';
const GOLD = '#FFC14D';
const GREEN = '#3DDC97';
const FONT = '"PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif';

const COLORS = [GOLD, CYAN, GREEN];

export const Awards: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const bg = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: 'clamp' });
  const title = spring({ frame: frame - 4, fps, config: { damping: 200 } });

  return (
    <AbsoluteFill style={{ background: '#05060F', fontFamily: FONT, overflow: 'hidden' }}>
      <Audio src={staticFile('sfx/whoosh.wav')} volume={0.12} />
      {data.awards.map((a, i) => (
        <Sequence key={a.label} from={26 + i * 14} durationInFrames={8}>
          <Audio src={staticFile('sfx/tick.wav')} volume={0.09} />
        </Sequence>
      ))}
      <AbsoluteFill
        style={{
          background: 'radial-gradient(circle at 50% 25%, rgba(80,26,140,0.6) 0%, rgba(8,5,20,0.96) 55%, #05060F 100%)',
          opacity: bg,
        }}
      />
      <div style={{ position: 'absolute', top: 120, left: 60, opacity: title, transform: `translateY(${(1 - title) * 30}px)` }}>
        <div style={{ fontSize: 26, letterSpacing: 8, color: CYAN }}>YEAR IN REVIEW</div>
        <div style={{ fontSize: 96, fontWeight: 900, color: '#fff', marginTop: 8, textShadow: `0 0 30px ${CYAN}55` }}>
          年度之最
        </div>
        <div style={{ width: 360, height: 5, background: GOLD, marginTop: 16, boxShadow: `0 0 20px ${GOLD}` }} />
      </div>

      <div style={{ position: 'absolute', top: 400, left: 60, right: 60 }}>
        {data.awards.map((a, i) => {
          const s = spring({ frame: frame - 26 - i * 14, fps, config: { damping: 18, stiffness: 100 } });
          const color = COLORS[i % COLORS.length];
          return (
            <div
              key={a.label}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 20,
                padding: '16px 26px',
                marginBottom: 11,
                borderRadius: 24,
                background: 'rgba(255,255,255,0.05)',
                border: `1px solid ${color}55`,
                boxShadow: `0 0 40px ${color}22`,
                opacity: s,
                transform: `translateX(${(1 - s) * 90}px)`,
              }}
            >
              <div style={{ fontSize: 46 }}>{a.icon}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 24, color: color, letterSpacing: 3 }}>{a.label}</div>
                <div style={{ fontSize: 40, fontWeight: 900, color: '#fff', lineHeight: 1.2 }}>{a.name}</div>
                <div style={{ fontSize: 18, color: 'rgba(255,255,255,0.55)', marginTop: 2 }}>{a.desc}</div>
              </div>
              <div style={{ fontSize: 28, fontWeight: 800, color, textAlign: 'right' }}>{a.value}</div>
            </div>
          );
        })}
      </div>

      <div style={{ position: 'absolute', left: 60, right: 60, bottom: 110 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 22, color: 'rgba(255,255,255,0.4)', marginBottom: 10 }}>
          <span>主演亲传弟子</span>
          <span>2025 — 2026 · 47 期</span>
        </div>
        <div style={{ height: 3, background: 'linear-gradient(90deg, #FFC14D, #EC48FF, transparent)' }} />
      </div>

      <AbsoluteFill
        style={{ background: 'radial-gradient(circle at 50% 40%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.5) 100%)', pointerEvents: 'none' }}
      />
    </AbsoluteFill>
  );
};
