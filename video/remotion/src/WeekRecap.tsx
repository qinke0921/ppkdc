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

export type WeekRecapProps = {
  index: number;
  mapName: string;
  dateRange: string;
  difficulty: string;
  image: string;
  top: { name: string; time: string; line: string; status: string }[];
  joined: number;
  roster: number;
  passed: number;
  absent: number;
};

const STATUS_COLOR: Record<string, string> = {
  over: '#FFC14D',
  passed: '#3DDC97',
  missed: '#FF5C7A',
};

const Grid: React.FC<{ opacity: number; shift: number }> = ({ opacity, shift }) => {
  const vlines = Array.from({ length: 21 }, (_, i) => i - 10);
  const hlines = Array.from({ length: 12 }, (_, i) => i);
  return (
    <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0, opacity }}>
      <defs>
        <linearGradient id="wv" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={CYAN} stopOpacity="0.04" />
          <stop offset="100%" stopColor={CYAN} stopOpacity="0.55" />
        </linearGradient>
        <linearGradient id="wh" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={MAGENTA} stopOpacity="0" />
          <stop offset="50%" stopColor={MAGENTA} stopOpacity="0.5" />
          <stop offset="100%" stopColor={MAGENTA} stopOpacity="0" />
        </linearGradient>
      </defs>
      {vlines.map((i) => (
        <line key={i} x1={540} y1={1500} x2={540 + i * 140 + shift * 3} y2={1920} stroke="url(#wv)" strokeWidth={2} />
      ))}
      {hlines.map((i) => {
        const t = (i / hlines.length + shift / 700) % 1;
        const y = 1500 + Math.pow(t, 2.2) * 420;
        return <line key={`h${i}`} x1={0} y1={y} x2={1080} y2={y} stroke="url(#wh)" strokeWidth={1.5} />;
      })}
    </svg>
  );
};

export const WeekRecap: React.FC<WeekRecapProps> = (p) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const shift = (frame * 1.4) % 700;
  const gridOpacity = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: 'clamp' });

  const headIn = spring({ frame: frame - 4, fps, config: { damping: 200 } });
  const imgIn = spring({ frame: frame - 14, fps, config: { damping: 18, stiffness: 90 } });
  const imgScale = interpolate(frame, [14, 150], [1.12, 1.0], { extrapolateRight: 'clamp' });
  const imgOpacity = interpolate(imgIn, [0, 1], [0, 1]);

  const statsIn = spring({ frame: frame - 104, fps, config: { damping: 200 } });
  const rate = p.joined ? Math.round((p.passed / p.joined) * 100) : 0;
  const barW = interpolate(statsIn, [0, 1], [0, rate]);

  return (
    <AbsoluteFill style={{ background: '#05060F', fontFamily: FONT, overflow: 'hidden' }}>
      <AbsoluteFill
        style={{
          background: 'radial-gradient(circle at 50% 30%, rgba(70,24,130,0.55) 0%, rgba(8,5,20,0.96) 55%, #05060F 100%)',
        }}
      />
      <Grid opacity={gridOpacity} shift={shift} />

      {/* 期次 + 日期 */}
      <div
        style={{
          position: 'absolute',
          top: 96,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          opacity: headIn,
          transform: `translateY(${(1 - headIn) * 24}px)`,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 18 }}>
          <div style={{ fontSize: 92, fontWeight: 900, color: '#fff', lineHeight: 1 }}>
            第 {p.index}
          </div>
          <div style={{ fontSize: 34, color: CYAN, fontWeight: 700 }}>期</div>
          <div
            style={{
              marginLeft: 10,
              padding: '6px 16px',
              borderRadius: 8,
              border: `1px solid ${CYAN}66`,
              color: CYAN,
              fontSize: 24,
            }}
          >
            {p.difficulty}
          </div>
        </div>
        <div style={{ fontSize: 26, color: 'rgba(255,255,255,0.55)', letterSpacing: 1 }}>{p.dateRange}</div>
      </div>

      {/* 地图名 */}
      <div
        style={{
          position: 'absolute',
          top: 220,
          left: 60,
          opacity: headIn,
          transform: `translateY(${(1 - headIn) * 20}px)`,
        }}
      >
        <div
          style={{
            fontSize: 84,
            fontWeight: 900,
            color: '#fff',
            letterSpacing: 2,
            textShadow: `0 0 30px ${CYAN}55`,
          }}
        >
          {p.mapName}
        </div>
      </div>

      {/* 地图图片 */}
      <div
        style={{
          position: 'absolute',
          top: 400,
          left: 60,
          right: 60,
          height: 660,
          borderRadius: 28,
          overflow: 'hidden',
          border: '2px solid rgba(0,229,255,0.45)',
          boxShadow: '0 0 60px rgba(0,229,255,0.18)',
          opacity: imgOpacity,
          transform: `scale(${imgScale})`,
        }}
      >
        <Img src={staticFile(p.image)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(180deg, rgba(5,6,15,0.05) 35%, rgba(5,6,15,0.92) 100%)',
          }}
        />
        <div style={{ position: 'absolute', left: 30, bottom: 26, display: 'flex', gap: 14 }}>
          <div
            style={{
              padding: '10px 22px',
              borderRadius: 999,
              background: 'rgba(0,229,255,0.14)',
              border: '1px solid rgba(0,229,255,0.55)',
              color: CYAN,
              fontSize: 26,
              fontWeight: 700,
            }}
          >
            参与 {p.joined} / {p.roster}
          </div>
          <div
            style={{
              padding: '10px 22px',
              borderRadius: 999,
              background: 'rgba(61,220,151,0.14)',
              border: '1px solid rgba(61,220,151,0.55)',
              color: '#3DDC97',
              fontSize: 26,
              fontWeight: 700,
            }}
          >
            达标 {p.passed}
          </div>
          <div
            style={{
              padding: '10px 22px',
              borderRadius: 999,
              background: 'rgba(255,92,122,0.12)',
              border: '1px solid rgba(255,92,122,0.5)',
              color: '#FF5C7A',
              fontSize: 26,
              fontWeight: 700,
            }}
          >
            逃课 {p.absent}
          </div>
        </div>
      </div>

      {/* 前三名 */}
      <div style={{ position: 'absolute', top: 1096, left: 60, right: 60, opacity: statsIn }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 24, color: 'rgba(255,255,255,0.5)', marginBottom: 10 }}>
          <span>达标率</span>
          <span style={{ color: '#3DDC97' }}>{rate}%</span>
        </div>
        <div style={{ height: 10, borderRadius: 999, background: 'rgba(255,255,255,0.08)', overflow: 'hidden' }}>
          <div style={{ width: `${barW}%`, height: '100%', background: 'linear-gradient(90deg, #00E5FF, #3DDC97)', boxShadow: '0 0 18px rgba(61,220,151,0.6)' }} />
        </div>
      </div>

      <div style={{ position: 'absolute', top: 1176, left: 60, right: 60 }}>
        <div style={{ fontSize: 26, color: 'rgba(255,255,255,0.5)', letterSpacing: 4, marginBottom: 18 }}>
          TOP 3
        </div>
        {p.top.map((t, i) => {
          const s = spring({ frame: frame - 56 - i * 8, fps, config: { damping: 20, stiffness: 110 } });
          const color = STATUS_COLOR[t.status] || '#fff';
          return (
            <div
              key={t.name}
              style={{
                display: 'flex',
                alignItems: 'center',
                padding: '20px 26px',
                marginBottom: 14,
                borderRadius: 18,
                background: 'rgba(255,255,255,0.045)',
                borderLeft: `5px solid ${color}`,
                opacity: s,
                transform: `translateX(${(1 - s) * 60}px)`,
              }}
            >
              <div style={{ width: 64, fontSize: 40, fontWeight: 900, color, fontStyle: 'italic' }}>#{i + 1}</div>
              <div style={{ flex: 1, fontSize: 38, fontWeight: 700, color: '#fff' }}>{t.name}</div>
              <div style={{ fontSize: 26, color: 'rgba(255,255,255,0.5)', marginRight: 18 }}>{t.line}</div>
              <div style={{ fontSize: 40, fontWeight: 800, color, fontVariantNumeric: 'tabular-nums' }}>{t.time}</div>
            </div>
          );
        })}
      </div>

      {/* 底部 */}
      <div
        style={{
          position: 'absolute',
          left: 60,
          bottom: 60,
          fontSize: 24,
          letterSpacing: 4,
          color: 'rgba(255,255,255,0.45)',
        }}
      >
        主演亲传弟子
      </div>

      <AbsoluteFill
        style={{ background: 'radial-gradient(circle at 50% 40%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.5) 100%)', pointerEvents: 'none' }}
      />
    </AbsoluteFill>
  );
};
