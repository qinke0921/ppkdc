import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import data from './highlight.json';

const CYAN = '#00E5FF';
const MAGENTA = '#FF2BD6';
const GOLD = '#FFC14D';
const FONT = '"PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif';

export const LineChanges: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const bg = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: 'clamp' });
  const title = spring({ frame: frame - 4, fps, config: { damping: 200 } });

  return (
    <AbsoluteFill style={{ background: '#05060F', fontFamily: FONT, overflow: 'hidden' }}>
      <AbsoluteFill
        style={{
          background: 'radial-gradient(circle at 50% 30%, rgba(60,20,120,0.6) 0%, rgba(8,5,20,0.96) 55%, #05060F 100%)',
          opacity: bg,
        }}
      />
      <div style={{ position: 'absolute', top: 110, left: 60, opacity: title, transform: `translateY(${(1 - title) * 30}px)` }}>
        <div style={{ fontSize: 26, letterSpacing: 8, color: CYAN }}>LINE PROGRESSION</div>
        <div style={{ fontSize: 92, fontWeight: 900, color: '#fff', marginTop: 8, textShadow: `0 0 30px ${CYAN}55` }}>分线变化</div>
        <div style={{ width: 420, height: 5, background: MAGENTA, marginTop: 14, boxShadow: `0 0 20px ${MAGENTA}` }} />
        <div style={{ marginTop: 18, fontSize: 34, fontWeight: 800, color: GOLD }}>{data.promotionCount} 人升线</div>
      </div>

      <div style={{ position: 'absolute', top: 470, left: 60, right: 60 }}>
        {data.promotions.map((p, i) => {
          const s = spring({ frame: frame - 30 - i * 10, fps, config: { damping: 20, stiffness: 120 } });
          return (
            <div
              key={p.name}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 16,
                padding: '16px 20px',
                marginBottom: 12,
                borderRadius: 16,
                background: 'rgba(255,255,255,0.045)',
                borderLeft: `4px solid ${GOLD}`,
                opacity: s,
                transform: `translateX(${(1 - s) * 70}px)`,
              }}
            >
              <div style={{ width: 190, fontSize: 34, fontWeight: 800, color: '#fff' }}>{p.name}</div>
              <div
                style={{
                  padding: '6px 16px',
                  borderRadius: 8,
                  fontSize: 24,
                  color: 'rgba(255,255,255,0.6)',
                  background: 'rgba(255,255,255,0.06)',
                }}
              >
                {p.from}
              </div>
              <div style={{ color: CYAN, fontSize: 30 }}>→</div>
              <div
                style={{
                  padding: '6px 16px',
                  borderRadius: 8,
                  fontSize: 24,
                  fontWeight: 800,
                  color: '#05060F',
                  background: GOLD,
                }}
              >
                {p.to}
              </div>
              <div style={{ flex: 1, textAlign: 'right', fontSize: 22, color: 'rgba(255,255,255,0.4)' }}>
                {p.steps > 1 ? `连升 ${p.steps} 档` : '升 1 档'}
              </div>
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
