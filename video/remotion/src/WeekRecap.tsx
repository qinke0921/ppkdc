import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
  staticFile,
} from 'remotion';

const CYAN = '#00E5FF';
const MAGENTA = '#FF2BD6';
const FONT = '"PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif';

type Submitted = { name: string; time: string; status: string };

export type WeekRecapProps = {
  index: number;
  mapName: string;
  dateRange: string;
  difficulty: string;
  image: string;
  top: { name: string; time: string; line: string; status: string }[];
  submitted: Submitted[];
  joined: number;
  roster: number;
  total: number;
  passed: number;
  absent: number;
};

const STATUS: Record<string, { color: string; mark: string }> = {
  over: { color: '#FFC14D', mark: '⚡' },
  passed: { color: '#3DDC97', mark: '✓' },
  missed: { color: '#FF5C7A', mark: '✕' },
  no_target: { color: '#8FA3C0', mark: '—' },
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
        <line key={i} x1={540} y1={1560} x2={540 + i * 140 + shift * 3} y2={1920} stroke="url(#wv)" strokeWidth={2} />
      ))}
      {hlines.map((i) => {
        const t = (i / hlines.length + shift / 700) % 1;
        const y = 1560 + Math.pow(t, 2.2) * 360;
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
  const imgIn = spring({ frame: frame - 12, fps, config: { damping: 18, stiffness: 90 } });
  const imgScale = interpolate(frame, [14, 150], [1.1, 1.0], { extrapolateRight: 'clamp' });
  const imgOpacity = interpolate(imgIn, [0, 1], [0, 1]);

  const statsIn = spring({ frame: frame - 84, fps, config: { damping: 200 } });
  // 达标 = 达标 + 超线（超线也算达标）
  const passedTotal = p.passed + p.submitted.filter((m) => m.status === 'over').length;
  const rate = p.roster ? Math.round((passedTotal / p.roster) * 100) : 0;
  const barW = interpolate(statsIn, [0, 1], [0, rate]);

  const counts = {
    over: p.submitted.filter((m) => m.status === 'over').length,
    passed: p.submitted.filter((m) => m.status === 'passed').length,
    absent: p.roster - p.submitted.length,
  };

  return (
    <AbsoluteFill style={{ background: '#05060F', fontFamily: FONT, overflow: 'hidden' }}>
      <Audio src={staticFile('sfx/whoosh.wav')} volume={0.1} />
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
          top: 88,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          opacity: headIn,
          transform: `translateY(${(1 - headIn) * 24}px)`,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 16 }}>
          <div style={{ fontSize: 86, fontWeight: 900, color: '#fff', lineHeight: 1 }}>第 {p.index}</div>
          <div style={{ fontSize: 32, color: CYAN, fontWeight: 700 }}>期</div>
          <div
            style={{
              marginLeft: 8,
              padding: '5px 14px',
              borderRadius: 8,
              border: `1px solid ${CYAN}66`,
              color: CYAN,
              fontSize: 22,
            }}
          >
            {p.difficulty}
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
          <div style={{ fontSize: 24, color: 'rgba(255,255,255,0.55)' }}>{p.dateRange}</div>
          <div style={{ fontSize: 19, marginTop: 6, color: 'rgba(255,255,255,0.38)' }}>
            <span style={{ color: '#FFC14D' }}>特别鸣谢课代表</span>
            <span style={{ color: 'rgba(255,255,255,0.55)' }}>：曼特宁 · 兔姐</span>
          </div>
        </div>
      </div>

      {/* 地图名 + 统计 */}
      <div style={{ position: 'absolute', top: 196, left: 60, opacity: headIn }}>
        <div style={{ fontSize: 76, fontWeight: 900, color: '#fff', letterSpacing: 2, textShadow: `0 0 28px ${CYAN}55` }}>
          {p.mapName}
        </div>
        <div style={{ display: 'flex', gap: 12, marginTop: 18 }}>
          <div style={{ padding: '8px 20px', borderRadius: 999, background: 'rgba(0,229,255,0.12)', border: '1px solid rgba(0,229,255,0.5)', color: CYAN, fontSize: 24, fontWeight: 700 }}>
            参与 {p.joined} / {p.roster}
          </div>
          <div style={{ padding: '8px 20px', borderRadius: 999, background: 'rgba(255,193,77,0.12)', border: '1px solid rgba(255,193,77,0.5)', color: '#FFC14D', fontSize: 24, fontWeight: 700 }}>
            超线 {counts.over}
          </div>
          <div style={{ padding: '8px 20px', borderRadius: 999, background: 'rgba(61,220,151,0.12)', border: '1px solid rgba(61,220,151,0.5)', color: '#3DDC97', fontSize: 24, fontWeight: 700 }}>
            达标 {passedTotal}
          </div>
          <div style={{ padding: '8px 20px', borderRadius: 999, background: 'rgba(255,92,122,0.1)', border: '1px solid rgba(255,92,122,0.45)', color: '#FF5C7A', fontSize: 24, fontWeight: 700 }}>
            逃课 {counts.absent}
          </div>
        </div>
      </div>

      {/* 地图 + 全员名单叠层 */}
      <div
        style={{
          position: 'absolute',
          top: 392,
          left: 60,
          right: 60,
          height: 700,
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
            background: 'linear-gradient(180deg, rgba(5,6,15,0.0) 28%, rgba(5,6,15,0.55) 46%, rgba(5,6,15,0.94) 62%)',
          }}
        />

        {/* 已交作业名单：只有成绩，达标/超线带符号 */}
        <div style={{ position: 'absolute', left: 24, right: 24, bottom: 18 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
            <div style={{ fontSize: 21, color: 'rgba(255,255,255,0.6)', letterSpacing: 2 }}>
              已交作业 {p.submitted.length}
            </div>
            <div style={{ display: 'flex', gap: 12, fontSize: 18 }}>
              <span style={{ color: '#FFC14D' }}>⚡ 超线</span>
              <span style={{ color: '#3DDC97' }}>✓ 达标</span>
              <span style={{ color: '#8FA3C0' }}>— 无基准</span>
              <span style={{ color: '#FF5C7A' }}>✕ 未达标</span>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', columnGap: 14, rowGap: 1 }}>
            {p.submitted.map((m, i) => {
              const s2 = STATUS[m.status] || STATUS.no_target;
              const a = spring({ frame: frame - 24 - i * 0.9, fps, config: { damping: 26, stiffness: 150 } });
              return (
                <div
                  key={m.name + i}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                    padding: '4px 2px',
                    borderBottom: '1px solid rgba(255,255,255,0.07)',
                    opacity: a,
                    transform: `translateY(${(1 - a) * 8}px)`,
                  }}
                >
                  <span style={{ fontSize: 16, color: s2.color, width: 16, textAlign: 'center' }}>{s2.mark}</span>
                  <span
                    style={{
                      flex: 1,
                      fontSize: 18,
                      fontWeight: 600,
                      color: m.status === 'no_target' ? 'rgba(255,255,255,0.62)' : '#fff',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    {m.name}
                  </span>
                  <span style={{ fontSize: 16, fontWeight: 700, color: s2.color, fontVariantNumeric: 'tabular-nums' }}>
                    {m.time}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* 达标率 */}
      <div style={{ position: 'absolute', top: 1120, left: 60, right: 60, opacity: statsIn }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 22, color: 'rgba(255,255,255,0.5)', marginBottom: 8 }}>
          <span>达标率（占总人数 {p.roster} 人）</span>
          <span style={{ color: '#3DDC97' }}>{rate}%</span>
        </div>
        <div style={{ height: 9, borderRadius: 999, background: 'rgba(255,255,255,0.08)', overflow: 'hidden' }}>
          <div style={{ width: `${barW}%`, height: '100%', background: 'linear-gradient(90deg, #00E5FF, #3DDC97)', boxShadow: '0 0 16px rgba(61,220,151,0.6)' }} />
        </div>
      </div>

      {/* TOP3 */}
      <div style={{ position: 'absolute', top: 1236, left: 60, right: 60 }}>
        <div style={{ fontSize: 22, color: 'rgba(255,255,255,0.45)', letterSpacing: 4, marginBottom: 12 }}>TOP 3</div>
        {p.top.map((t, i) => {
          const s = spring({ frame: frame - 46 - i * 8, fps, config: { damping: 20, stiffness: 110 } });
          const color = (STATUS[t.status] || STATUS.passed).color;
          return (
            <div
              key={t.name}
              style={{
                display: 'flex',
                alignItems: 'center',
                padding: '24px 26px',
                marginBottom: 14,
                borderRadius: 16,
                background: 'rgba(255,255,255,0.045)',
                borderLeft: `5px solid ${color}`,
                opacity: s,
                transform: `translateX(${(1 - s) * 60}px)`,
              }}
            >
              <div style={{ width: 62, fontSize: 38, fontWeight: 900, color, fontStyle: 'italic' }}>#{i + 1}</div>
              <div style={{ flex: 1, fontSize: 38, fontWeight: 700, color: '#fff' }}>{t.name}</div>
              <div style={{ fontSize: 22, color: 'rgba(255,255,255,0.45)', marginRight: 16 }}>{t.line}</div>
              <div style={{ fontSize: 40, fontWeight: 800, color, fontVariantNumeric: 'tabular-nums' }}>{t.time}</div>
            </div>
          );
        })}
      </div>

      <div style={{ position: 'absolute', left: 60, right: 60, bottom: 132 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 20, color: 'rgba(255,255,255,0.42)', marginBottom: 8 }}>
          <span>主演亲传弟子</span>
          <span>第 {p.index} / {p.total} 期</span>
        </div>
        <div style={{ height: 4, borderRadius: 999, background: 'rgba(255,255,255,0.08)' }}>
          <div
            style={{
              width: `${(p.index / p.total) * 100}%`,
              height: '100%',
              borderRadius: 999,
              background: `linear-gradient(90deg, ${CYAN}, ${MAGENTA})`,
              boxShadow: `0 0 14px ${CYAN}66`,
            }}
          />
        </div>
      </div>

      <AbsoluteFill
        style={{ background: 'radial-gradient(circle at 50% 40%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.5) 100%)', pointerEvents: 'none' }}
      />
    </AbsoluteFill>
  );
};
