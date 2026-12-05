import React from 'react';
import { AbsoluteFill, Audio, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';

const CYAN = '#00E5FF';
const GOLD = '#FFC14D';
const MAGENTA = '#FF2BD6';
const FONT = '"PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif';

const Reveal: React.FC<{ at: number; children: React.ReactNode; size?: number; color?: string }> = ({
  at,
  children,
  size = 74,
  color = '#fff',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - at, fps, config: { damping: 24, stiffness: 90 } });
  const o = interpolate(frame, [at, at + 14], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <div style={{ overflow: 'hidden', marginBottom: 18 }}>
      <div
        style={{
          transform: `translateY(${(1 - s) * 110}%)`,
          opacity: o,
          fontSize: size,
          fontWeight: 900,
          color,
          letterSpacing: 4,
          lineHeight: 1.25,
          textShadow: '0 0 40px rgba(0,229,255,0.25)',
        }}
      >
        {children}
      </div>
    </div>
  );
};

export const Outlook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const bg = interpolate(frame, [0, 24], [0, 1], { extrapolateRight: 'clamp' });
  const numIn = spring({ frame: frame - 6, fps, config: { damping: 30, stiffness: 60 } });
  const numScale = interpolate(frame, [0, 300], [1.06, 1.0], { extrapolateRight: 'clamp' });
  const sweep = interpolate(frame, [120, 200], [-400, 1500], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const lineW = interpolate(frame, [30, 90], [0, 520], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ background: '#04050C', fontFamily: FONT, overflow: 'hidden' }}>
      <Audio src={staticFile('sfx/riser.wav')} volume={0.22} />
      <AbsoluteFill
        style={{
          background: 'radial-gradient(circle at 50% 42%, rgba(80,24,140,0.55) 0%, rgba(6,4,16,0.97) 58%, #04050C 100%)',
          opacity: bg,
        }}
      />

      {/* 背景巨字 2027 */}
      <div
        style={{
          position: 'absolute',
          top: 120,
          left: 0,
          right: 0,
          textAlign: 'center',
          fontSize: 340,
          fontWeight: 900,
          color: 'transparent',
          WebkitTextStroke: `2px rgba(0,229,255,0.16)`,
          letterSpacing: 10,
          transform: `scale(${numScale})`,
          opacity: interpolate(numIn, [0, 1], [0, 1]),
        }}
      >
        2027
      </div>

      {/* 光扫 */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          bottom: 0,
          width: 180,
          left: sweep,
          background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.06), transparent)',
          transform: 'rotate(12deg)',
          pointerEvents: 'none',
        }}
      />

      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0, opacity: 0.55 }}>
        <defs>
          <linearGradient id="og" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={CYAN} stopOpacity="0.02" />
            <stop offset="100%" stopColor={CYAN} stopOpacity="0.35" />
          </linearGradient>
        </defs>
        {Array.from({ length: 15 }, (_, i) => (
          <line key={i} x1={540} y1={1430} x2={540 + (i - 7) * 150} y2={1920} stroke="url(#og)" strokeWidth={1.6} />
        ))}
        {Array.from({ length: 7 }, (_, i) => {
          const y = 1430 + Math.pow(i / 7, 2.2) * 490;
          return <line key={`h${i}`} x1={0} y1={y} x2={1080} y2={y} stroke={MAGENTA} strokeOpacity={0.18} strokeWidth={1.4} />;
        })}
      </svg>

      <div style={{ position: 'absolute', top: 620, left: 84, right: 84 }}>
        <Reveal at={24} size={30} color={CYAN}>
          <span style={{ letterSpacing: 12 }}>LOOKING FORWARD</span>
        </Reveal>

        <Reveal at={40} size={86}>
          展望 <span style={{ color: GOLD, textShadow: `0 0 40px ${GOLD}66` }}>2027</span>
        </Reveal>

        <div style={{ width: lineW, height: 4, background: `linear-gradient(90deg, ${GOLD}, ${MAGENTA})`, margin: '10px 0 34px' }} />

        <Reveal at={70} size={62}>
          我们将会<span style={{ color: CYAN }}>一起进步</span>
        </Reveal>

        <Reveal at={100} size={62}>
          携手共建<span style={{ color: GOLD }}>演门</span>辉煌新篇章
        </Reveal>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 18,
            marginTop: 14,
            opacity: interpolate(frame, [140, 170], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
            transform: `translateY(${interpolate(frame, [140, 170], [18, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}px)`,
          }}
        >
          <div style={{ width: 4, height: 46, background: `linear-gradient(180deg, ${GOLD}, ${MAGENTA})`, borderRadius: 2 }} />
          <div style={{ fontSize: 40, fontWeight: 700, color: 'rgba(255,255,255,0.92)', letterSpacing: 3 }}>
            不止师傅，更是<span style={{ color: GOLD }}>挚友</span>
          </div>
        </div>
      </div>

      <div
        style={{
          position: 'absolute',
          left: 84,
          bottom: 120,
          fontSize: 22,
          letterSpacing: 4,
          color: 'rgba(255,255,255,0.38)',
          opacity: interpolate(frame, [180, 210], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
        }}
      >
        主演亲传弟子 · 2025 — 2026
      </div>

      <AbsoluteFill
        style={{ background: 'radial-gradient(circle at 50% 42%, rgba(0,0,0,0) 40%, rgba(0,0,0,0.6) 100%)', pointerEvents: 'none' }}
      />
    </AbsoluteFill>
  );
};
