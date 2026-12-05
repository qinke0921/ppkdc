import React from 'react';
import { AbsoluteFill, Audio, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';

const CYAN = '#00E5FF';
const MAGENTA = '#FF2BD6';
const FONT = '"PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif';

export const EndCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const bg = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: 'clamp' });
  const t1 = spring({ frame: frame - 6, fps, config: { damping: 16, stiffness: 90 } });
  const t2 = spring({ frame: frame - 26, fps, config: { damping: 18, stiffness: 90 } });
  const ch = spring({ frame: frame - 40, fps, config: { damping: 18, stiffness: 70 } });

  const pulse = 1 + Math.sin(frame / 12) * 0.01;

  return (
    <AbsoluteFill style={{ background: '#05060F', fontFamily: FONT, overflow: 'hidden' }}>
      <Audio src={staticFile('sfx/thump.wav')} volume={0.22} />
      <AbsoluteFill
        style={{
          background: 'radial-gradient(circle at 50% 38%, rgba(90,30,160,0.6) 0%, rgba(8,5,20,0.96) 55%, #05060F 100%)',
          opacity: bg,
        }}
      />

      {/* 光带 */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: 760,
          width: 1200,
          height: 4,
          transform: 'translateX(-50%)',
          background: `linear-gradient(90deg, transparent, ${CYAN}, ${MAGENTA}, transparent)`,
          opacity: interpolate(t1, [0, 1], [0, 0.9]),
          filter: 'blur(1px)',
        }}
      />

      {/* 主文案 */}
      <div
        style={{
          position: 'absolute',
          top: 470,
          left: 0,
          right: 0,
          textAlign: 'center',
          opacity: t1,
          transform: `translateY(${(1 - t1) * 40}px) scale(${pulse})`,
        }}
      >
        <div style={{ fontSize: 40, letterSpacing: 10, color: CYAN, marginBottom: 26 }}>YANMEN FAMILY</div>
        <div
          style={{
            fontSize: 110,
            fontWeight: 900,
            color: '#fff',
            lineHeight: 1.08,
            textShadow: `0 0 34px ${CYAN}88, 0 0 70px ${MAGENTA}44`,
          }}
        >
          演门大家庭
        </div>
      </div>

      <div
        style={{
          position: 'absolute',
          top: 780,
          left: 0,
          right: 0,
          textAlign: 'center',
          opacity: t2,
          transform: `translateY(${(1 - t2) * 30}px)`,
        }}
      >
        <div style={{ fontSize: 66, fontWeight: 800, color: '#fff', letterSpacing: 6 }}>
          欢迎你的加入
        </div>
        <div style={{ fontSize: 28, color: 'rgba(190,230,255,0.7)', letterSpacing: 8, marginTop: 20 }}>
          主演亲传弟子
        </div>
      </div>

      <Img
        src={staticFile('assets/char-neon.png')}
        style={{
          position: 'absolute',
          bottom: 70,
          right: -40,
          width: 720,
          opacity: interpolate(ch, [0, 1], [0, 1]),
          transform: `translateY(${(1 - ch) * 120}px)`,
        }}
      />

      <AbsoluteFill
        style={{ background: 'radial-gradient(circle at 50% 40%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.55) 100%)', pointerEvents: 'none' }}
      />
    </AbsoluteFill>
  );
};
