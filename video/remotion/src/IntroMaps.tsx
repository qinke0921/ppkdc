import React from 'react';
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import mapsRaw from './allmaps.json';

const CYAN = '#00E5FF';
const MAGENTA = '#FF2BD6';
const FONT = '"PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif';

type W = { index: number; mapName: string; image: string; dateRange: string };
const ALL = mapsRaw as unknown as W[];

const STEP = 9;          // 每张 0.3 秒
const START = 24;
const FAN_AT = START + ALL.length * STEP + 12;
const FAN_DUR = 46;
const HOLD = 40;
export const INTRO_LEN = FAN_AT + FAN_DUR + HOLD;

function seeded(i: number, salt: number) {
  const x = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453;
  return x - Math.floor(x);
}

export const IntroMaps: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleIn = spring({ frame: frame - 2, fps, config: { damping: 200 } });
  const fan = spring({ frame: frame - FAN_AT, fps, config: { damping: 26, stiffness: 70 } });

  const shown = Math.min(ALL.length, Math.max(0, Math.floor((frame - START) / STEP) + 1));
  const current = ALL[Math.max(0, shown - 1)];

  const cols = 5;

  return (
    <AbsoluteFill style={{ background: '#05060F', fontFamily: FONT, overflow: 'hidden' }}>
      <AbsoluteFill
        style={{
          background: 'radial-gradient(circle at 50% 30%, rgba(80,26,140,0.6) 0%, rgba(8,5,20,0.96) 55%, #05060F 100%)',
        }}
      />

      <div style={{ position: 'absolute', top: 74, left: 54, opacity: titleIn, transform: `translateY(${(1 - titleIn) * 24}px)` }}>
        <div style={{ fontSize: 22, letterSpacing: 7, color: CYAN }}>YANMEN · ANNUAL REPORT</div>
        <div style={{ fontSize: 112, fontWeight: 900, color: '#fff', lineHeight: 1.05, marginTop: 6, textShadow: `0 0 34px ${CYAN}66` }}>
          演门
        </div>
        <div style={{ width: 280, height: 5, background: MAGENTA, marginTop: 10, boxShadow: `0 0 18px ${MAGENTA}` }} />
        <div style={{ fontSize: 42, fontWeight: 700, color: '#fff', marginTop: 18 }}>2025 — 2026 年度总结</div>
        <div style={{ fontSize: 23, color: 'rgba(190,230,255,0.75)', marginTop: 6 }}>47 期 · 45 张图 · 3687 次打卡</div>
      </div>

      {/* 卡片从上方一路往下叠 */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}>
        {ALL.map((m, i) => {
          const appear = START + i * STEP;
          if (frame < appear) return null;
          const s = spring({ frame: frame - appear, fps, config: { damping: 24, stiffness: 110 } });
          const sx = (seeded(i, 1) - 0.5) * 44;
          const sy = i * 16;
          const rot = (seeded(i, 3) - 0.5) * 7;

          const col = i % cols;
          const row = Math.floor(i / cols);
          const gx = (col - (cols - 1) / 2) * 150;
          const gy = 470 + row * 92;

          const x = interpolate(fan, [0, 1], [sx, gx]);
          const y = interpolate(fan, [0, 1], [470 + sy, gy]);
          const r = interpolate(fan, [0, 1], [rot, 0]);
          const sc = interpolate(fan, [0, 1], [1, 0.18]);

          return (
            <div
              key={m.index}
              style={{
                position: 'absolute',
                left: '50%',
                top: 0,
                width: 660,
                height: 405,
                marginLeft: -330,
                transform: `translate(${x}px, ${y}px) rotate(${r}deg) scale(${sc})`,
                opacity: s,
                borderRadius: 20,
                overflow: 'hidden',
                border: '1px solid rgba(0,229,255,0.3)',
                boxShadow: '0 14px 44px rgba(0,0,0,0.5)',
                background: '#0a0718',
              }}
            >
              <Img src={staticFile(m.image)} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
            </div>
          );
        })}
      </div>

      {/* 当前期提示 */}
      {frame < FAN_AT && (
        <div
          style={{
            position: 'absolute',
            left: 54,
            bottom: 150,
            opacity: interpolate(frame, [START, START + 12], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
          }}
        >
          <div style={{ fontSize: 64, fontWeight: 900, color: '#fff', fontVariantNumeric: 'tabular-nums' }}>
            第 {current.index} <span style={{ fontSize: 26, color: CYAN }}>期</span>
          </div>
          <div style={{ fontSize: 26, color: 'rgba(255,255,255,0.6)', marginTop: 4 }}>{current.mapName}</div>
          <div style={{ width: 300, height: 4, background: 'rgba(255,255,255,0.12)', marginTop: 14 }}>
            <div
              style={{
                width: `${(shown / ALL.length) * 100}%`,
                height: '100%',
                background: `linear-gradient(90deg, ${CYAN}, ${MAGENTA})`,
              }}
            />
          </div>
        </div>
      )}

      <AbsoluteFill
        style={{ background: 'radial-gradient(circle at 50% 40%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.55) 100%)', pointerEvents: 'none' }}
      />
    </AbsoluteFill>
  );
};
