import React from 'react';
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

const CYAN = '#00E5FF';
const MAGENTA = '#FF2BD6';
const FONT = '"PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif';

const Grid: React.FC<{ opacity: number; shift: number }> = ({ opacity, shift }) => {
  const vlines = Array.from({ length: 23 }, (_, i) => i - 11);
  const hlines = Array.from({ length: 14 }, (_, i) => i);
  return (
    <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0, opacity }}>
      <defs>
        <linearGradient id="vgrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={CYAN} stopOpacity="0.05" />
          <stop offset="100%" stopColor={CYAN} stopOpacity="0.75" />
        </linearGradient>
        <linearGradient id="hgrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={MAGENTA} stopOpacity="0" />
          <stop offset="50%" stopColor={MAGENTA} stopOpacity="0.65" />
          <stop offset="100%" stopColor={MAGENTA} stopOpacity="0" />
        </linearGradient>
      </defs>
      {vlines.map((i) => (
        <line key={`v${i}`} x1={540} y1={900} x2={540 + i * 130 + shift * 4} y2={1920} stroke="url(#vgrad)" strokeWidth={2} />
      ))}
      {hlines.map((i) => {
        const t = (i / hlines.length + shift / 900) % 1;
        const y = 900 + Math.pow(t, 2.4) * 1020;
        return <line key={`h${i}`} x1={0} y1={y} x2={1080} y2={y} stroke="url(#hgrad)" strokeWidth={1.6} />;
      })}
      <line x1={0} y1={900} x2={1080} y2={900} stroke="#ffffff" strokeOpacity={0.35} strokeWidth={2} />
    </svg>
  );
};

const Scanlines: React.FC = () => (
  <div
    style={{
      position: 'absolute',
      inset: 0,
      background: 'repeating-linear-gradient(0deg, rgba(0,0,0,0.22) 0px, rgba(0,0,0,0.22) 1px, transparent 1px, transparent 4px)',
      opacity: 0.35,
      pointerEvents: 'none',
    }}
  />
);

const Stat: React.FC<{ value: number; label: string; color: string; delay: number }> = ({ value, label, color, delay }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - delay, fps, config: { damping: 200 } });
  const n = Math.round(interpolate(s, [0, 1], [0, value]));
  return (
    <div style={{ flex: 1, textAlign: 'center', opacity: s, transform: `translateY(${(1 - s) * 30}px)` }}>
      <div style={{ fontSize: 78, fontWeight: 800, color, fontVariantNumeric: 'tabular-nums', textShadow: `0 0 24px ${color}66` }}>{n}</div>
      <div style={{ fontSize: 26, color: 'rgba(255,255,255,0.62)', marginTop: 6 }}>{label}</div>
    </div>
  );
};

export const Sample: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const bgFade = interpolate(frame, [0, 18], [0, 1], { extrapolateRight: 'clamp' });
  const gridOpacity = interpolate(frame, [0, 30], [0, 1], { extrapolateRight: 'clamp' });
  const shift = (frame * 1.6) % 900;

  const titleSpring = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });
  const titleScale = interpolate(titleSpring, [0, 1], [0.86, 1]);
  const titleOpacity = interpolate(frame, [0, 14], [0, 1], { extrapolateRight: 'clamp' });

  const subOpacity = interpolate(frame, [30, 48], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const statsOpacity = interpolate(frame, [50, 62], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const cardSpring = spring({ frame: frame - 92, fps, config: { damping: 16, stiffness: 90 } });
  const cardX = interpolate(cardSpring, [0, 1], [420, 0]);
  const outro = interpolate(frame, [132, 146], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const cardOpacity = interpolate(frame, [92, 108], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) * (1 - outro);
  const cardY = -outro * 140;

  const charSpring = spring({ frame: frame - 132, fps, config: { damping: 18, stiffness: 70 } });
  const charY = interpolate(charSpring, [0, 1], [520, 0]);

  const pulse = 1 + Math.sin(frame / 9) * 0.012;
  const glow = 26 + Math.sin(frame / 7) * 10;

  const endFade = interpolate(frame, [168, 180], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ background: '#05060F', fontFamily: FONT, overflow: 'hidden' }}>
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at 50% 42%, rgba(90,30,160,0.55) 0%, rgba(10,6,24,0.95) 52%, #05060F 100%)`,
          opacity: bgFade,
        }}
      />
      <Grid opacity={gridOpacity * 0.9} shift={shift} />
      <Scanlines />

      {/* 片头标题 */}
      <div
        style={{
          position: 'absolute',
          top: 210,
          left: 78,
          opacity: titleOpacity * endFade,
          transform: `scale(${titleScale * pulse})`,
          transformOrigin: 'left top',
        }}
      >
        <div style={{ fontSize: 26, letterSpacing: 8, color: CYAN, opacity: 0.9 }}>YANMEN · ANNUAL REPORT</div>
        <div
          style={{
            fontSize: 210,
            fontWeight: 900,
            color: '#fff',
            lineHeight: 1.02,
            marginTop: 8,
            textShadow: `0 0 ${glow}px ${CYAN}, 0 0 ${glow * 2}px rgba(0,229,255,0.45)`,
          }}
        >
          演门
        </div>
        <div style={{ width: 420, height: 5, marginTop: 18, background: MAGENTA, boxShadow: `0 0 20px ${MAGENTA}` }} />
      </div>

      {/* 副标题 */}
      <div style={{ position: 'absolute', top: 700, left: 78, opacity: subOpacity * endFade }}>
        <div style={{ fontSize: 56, fontWeight: 700, color: '#fff' }}>2025 — 2026 年度总结</div>
        <div style={{ fontSize: 30, color: 'rgba(190,230,255,0.8)', marginTop: 12 }}>47 期 · 45 张图 · 3687 次打卡</div>
      </div>

      {/* 数据条 */}
      <div
        style={{
          position: 'absolute',
          top: 860,
          left: 60,
          right: 60,
          display: 'flex',
          opacity: statsOpacity * endFade * (1 - outro * 0.9),
          padding: '28px 0',
          borderTop: '1px solid rgba(255,255,255,0.12)',
          borderBottom: '1px solid rgba(255,255,255,0.12)',
        }}
      >
        <Stat value={47} label="期数" color={CYAN} delay={54} />
        <Stat value={45} label="地图" color="#9fe8ff" delay={60} />
        <Stat value={3687} label="打卡" color={MAGENTA} delay={66} />
      </div>

      {/* 地图卡 */}
      <div
        style={{
          position: 'absolute',
          top: 1050,
          left: 78,
          width: 780,
          opacity: cardOpacity * endFade,
          transform: `translate(${cardX}px, ${cardY}px)`,
        }}
      >
        <div
          style={{
            position: 'relative',
            borderRadius: 26,
            overflow: 'hidden',
            border: `2px solid rgba(0,229,255,0.55)`,
            boxShadow: `0 0 42px rgba(0,229,255,0.25)`,
          }}
        >
          <Img src={staticFile('assets/map-suzuka.jpg')} style={{ width: '100%', display: 'block' }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(5,6,15,0) 40%, rgba(5,6,15,0.85) 100%)' }} />
          <div style={{ position: 'absolute', left: 24, bottom: 18 }}>
            <div style={{ fontSize: 40, fontWeight: 800, color: '#fff' }}>铃鹿赛道</div>
            <div style={{ fontSize: 22, color: 'rgba(190,230,255,0.85)', marginTop: 4 }}>第 12 期 · 2026.01.26 - 02.01</div>
          </div>
          <div
            style={{
              position: 'absolute',
              right: 20,
              top: 18,
              padding: '8px 18px',
              borderRadius: 999,
              background: 'rgba(5,6,15,0.72)',
              border: '1px solid rgba(0,229,255,0.6)',
              color: CYAN,
              fontSize: 22,
              fontWeight: 700,
            }}
          >
            达标 23 / 41
          </div>
        </div>
      </div>

      {/* 人物 */}
      <Img
        src={staticFile('assets/char-neon.png')}
        style={{
          position: 'absolute',
          bottom: -40,
          right: -120,
          width: 980,
          transform: `translateY(${charY}px)`,
          opacity: interpolate(charSpring, [0, 0.6], [0, 1], { extrapolateRight: 'clamp' }),
          filter: 'drop-shadow(0 0 40px rgba(0,229,255,0.25))',
        }}
      />

      {/* 片尾角标 */}
      <div
        style={{
          position: 'absolute',
          left: 78,
          bottom: 64,
          fontSize: 24,
          letterSpacing: 4,
          color: 'rgba(255,255,255,0.55)',
          opacity: endFade,
        }}
      >
        PLAY.CLUB
      </div>

      {/* 暗角 */}
      <AbsoluteFill
        style={{ background: 'radial-gradient(circle at 50% 45%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.55) 100%)', pointerEvents: 'none' }}
      />
    </AbsoluteFill>
  );
};
