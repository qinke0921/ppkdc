import React from 'react';
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import mapsRaw from './allmaps.json';

const CYAN = '#00E5FF';
const MAGENTA = '#FF2BD6';
const GOLD = '#FFC14D';
const FONT = '"PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif';

type W = { index: number; mapName: string; image: string; dateRange: string };
const ALL = mapsRaw as unknown as W[];

function seeded(i: number, salt: number) {
  const x = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453;
  return x - Math.floor(x);
}

export const IntroMaps: React.FC = () => {
  const maps = ALL;
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleIn = spring({ frame: frame - 4, fps, config: { damping: 200 } });
  const fan = spring({ frame: frame - 210, fps, config: { damping: 26, stiffness: 70 } });

  const cols = 5;

  return (
    <AbsoluteFill style={{ background: '#05060F', fontFamily: FONT, overflow: 'hidden' }}>
      <AbsoluteFill
        style={{
          background: 'radial-gradient(circle at 50% 30%, rgba(80,26,140,0.6) 0%, rgba(8,5,20,0.96) 55%, #05060F 100%)',
        }}
      />

      {/* 标题 */}
      <div style={{ position: 'absolute', top: 80, left: 54, opacity: titleIn, transform: `translateY(${(1 - titleIn) * 24}px)` }}>
        <div style={{ fontSize: 22, letterSpacing: 7, color: CYAN }}>YANMEN · ANNUAL REPORT</div>
        <div style={{ fontSize: 118, fontWeight: 900, color: '#fff', lineHeight: 1.05, marginTop: 6, textShadow: `0 0 34px ${CYAN}66` }}>
          演门
        </div>
        <div style={{ width: 300, height: 5, background: MAGENTA, marginTop: 10, boxShadow: `0 0 18px ${MAGENTA}` }} />
        <div style={{ fontSize: 46, fontWeight: 700, color: '#fff', marginTop: 20 }}>2025 — 2026 年度总结</div>
        <div style={{ fontSize: 24, color: 'rgba(190,230,255,0.75)', marginTop: 8 }}>47 期 · 45 张图 · 3687 次打卡</div>
      </div>

      {/* 卡片堆叠区 */}
      <div style={{ position: 'absolute', top: 470, left: 0, right: 0, height: 1400 }}>
        {maps.map((m, i) => {
          const appear = 26 + i * 3.1;
          const s = spring({ frame: frame - appear, fps, config: { damping: 22, stiffness: 120 } });
          const sx = (seeded(i, 1) - 0.5) * 150;
          const sy = (seeded(i, 2) - 0.5) * 90;
          const rot = (seeded(i, 3) - 0.5) * 16;
          const col = i % cols;
          const row = Math.floor(i / cols);
          const gx = (col - (cols - 1) / 2) * 150;
          const gy = row * 92;

          const x = interpolate(fan, [0, 1], [sx, gx]);
          const y = interpolate(fan, [0, 1], [sy, gy]);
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
                marginLeft: -330,
                transform: `translate(${x}px, ${y}px) rotate(${r}deg) scale(${sc})`,
                opacity: s,
                borderRadius: 22,
                overflow: 'hidden',
                border: '1px solid rgba(0,229,255,0.35)',
                boxShadow: '0 10px 40px rgba(0,0,0,0.45)',
                background: '#0a0718',
              }}
            >
              <Img src={staticFile(m.image)} style={{ width: '100%', height: 405, objectFit: 'cover', display: 'block' }} />
              <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, padding: '14px 20px', background: 'linear-gradient(180deg, transparent, rgba(5,6,15,0.92))' }}>
                <div style={{ fontSize: 30, fontWeight: 800, color: '#fff' }}>{m.mapName}</div>
                <div style={{ fontSize: 18, color: CYAN, marginTop: 2 }}>第 {m.index} 期 · {m.dateRange}</div>
              </div>
            </div>
          );
        })}
      </div>

      <AbsoluteFill
        style={{ background: 'radial-gradient(circle at 50% 40%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.55) 100%)', pointerEvents: 'none' }}
      />
    </AbsoluteFill>
  );
};
