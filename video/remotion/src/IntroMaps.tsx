import React from 'react';
import { AbsoluteFill, Audio, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import mapsRaw from './allmaps.json';

const CYAN = '#00E5FF';
const MAGENTA = '#FF2BD6';
const FONT = '"PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif';

type W = { index: number; mapName: string; image: string; dateRange: string; pass: number; roster: number };
const ALL = mapsRaw as unknown as W[];

const STEP = 4.5;
const START = 100;
const TITLE_AT = 316;
const FAN_AT = 328;
const FAN_DUR = 46;
const HOLD = 36;
export const INTRO_LEN = FAN_AT + FAN_DUR + HOLD;

function seeded(i: number, salt: number) {
  const x = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453;
  return x - Math.floor(x);
}

export const IntroMaps: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fan = spring({ frame: frame - FAN_AT, fps, config: { damping: 26, stiffness: 70 } });
  const titleIn = spring({ frame: frame - TITLE_AT, fps, config: { damping: 12, stiffness: 200 } });
  const titleScale = interpolate(titleIn, [0, 1], [1.5, 1]);
  const gridPhase = interpolate(frame, [FAN_AT + 4, FAN_AT + 26], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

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

      {/* 开场传送门 */}
      {frame < 100 && (
        <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
          {[0, 1, 2, 3].map((i) => {
            const p = interpolate(frame, [i * 5, 62 + i * 6], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
            const r = 30 + p * (420 + i * 90);
            return (
              <circle key={i} cx={540} cy={950} r={r} fill="none" stroke={i % 2 ? MAGENTA : CYAN}
                strokeWidth={3 - i * 0.4} opacity={(1 - p) * 0.85}
                style={{ filter: `drop-shadow(0 0 12px ${i % 2 ? MAGENTA : CYAN})` }} />
            );
          })}
          {Array.from({ length: 18 }, (_, i) => {
            const a = (i / 18) * Math.PI * 2 + frame * 0.03;
            const len = interpolate(frame, [0, 70], [0, 300], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
            const fade = Math.max(0, 1 - frame / 88);
            return (
              <line key={`l${i}`} x1={540 + Math.cos(a) * 70} y1={950 + Math.sin(a) * 70}
                x2={540 + Math.cos(a) * (70 + len)} y2={950 + Math.sin(a) * (70 + len)}
                stroke={CYAN} strokeWidth={2} opacity={fade * 0.55} />
            );
          })}
        </svg>
      )}

      {/* 开场主标题 */}
      {frame < 100 && (
        <div
          style={{
            position: 'absolute',
            top: 820,
            left: 0,
            right: 0,
            textAlign: 'center',
            opacity: interpolate(frame, [6, 22], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
              * interpolate(frame, [84, 98], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
            transform: `translateY(${interpolate(frame, [6, 26], [28, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}px)`,
          }}
        >
          <div style={{ fontSize: 62, fontWeight: 900, color: '#FFC14D', letterSpacing: 8, textShadow: '0 0 34px rgba(255,193,77,0.5)' }}>
            主演亲传弟子
          </div>
          <div style={{ fontSize: 42, fontWeight: 700, color: '#fff', letterSpacing: 4, marginTop: 18 }}>
            2025 — 2026 年度总结
          </div>
          <div style={{ width: 300, height: 3, margin: '26px auto 0', background: `linear-gradient(90deg, transparent, ${CYAN}, transparent)` }} />
        </div>
      )}

      {/* 叠图阶段主标题 */}
      {frame >= 94 && frame < 320 && (
        <div
          style={{
            position: 'absolute',
            top: 110,
            left: 0,
            right: 0,
            textAlign: 'center',
            opacity: interpolate(frame, [96, 114], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
              * interpolate(frame, [296, 314], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
            transform: `translateY(${interpolate(frame, [96, 118], [22, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}px)`,
          }}
        >
          <div style={{ fontSize: 20, letterSpacing: 8, color: '#00E5FF' }}>YANMEN · WEEKLY MAP REPORT</div>
          <div style={{ fontSize: 66, fontWeight: 900, color: '#fff', marginTop: 8, letterSpacing: 2, textShadow: '0 0 30px rgba(0,229,255,0.45)' }}>
            <span style={{ color: '#FFC14D' }}>演门</span>年度周图任务汇总
          </div>
          <div style={{ width: 420, height: 3, margin: '18px auto 0', background: 'linear-gradient(90deg, transparent, #EC48FF, transparent)' }} />
        </div>
      )}

      {/* 卡片堆叠（此阶段不出现标题） */}
      <div style={{ position: 'absolute', inset: 0 }}>
        {ALL.map((m, i) => {
          const appear = Math.round(START + i * STEP);
          if (frame < appear) return null;
          const pop = spring({ frame: frame - appear, fps, config: { damping: 24, stiffness: 110 } });
          const sx = (seeded(i, 1) - 0.5) * 44;
          const sy = i * 16;
          const rot = (seeded(i, 3) - 0.5) * 7;
          const col = i % cols;
          const row = Math.floor(i / cols);
          const gx = (col - (cols - 1) / 2) * 140;
          const gy = 560 + row * 84;
          const x = interpolate(fan, [0, 1], [sx, gx]);
          const y = interpolate(fan, [0, 1], [470 + sy, gy]);
          const r = interpolate(fan, [0, 1], [rot, 0]);
          const sc = interpolate(fan, [0, 1], [1, 0.17]);
          return (
            <div key={m.index} style={{
              position: 'absolute', left: '50%', top: 0, transformOrigin: 'top center',
              width: 660, height: 405, marginLeft: -330,
              transform: `translate(${x}px, ${y}px) rotate(${r}deg) scale(${sc * (0.94 + 0.06 * pop)})`,
              borderRadius: 20, overflow: 'hidden',
              border: '1px solid rgba(0,229,255,0.3)',
              boxShadow: '0 14px 44px rgba(0,0,0,0.5)', background: '#0a0718',
            }}>
              <Img src={staticFile(m.image)} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
              {i === shown - 1 && frame < FAN_AT && (
                <div style={{
                  position: 'absolute', left: 0, right: 0, bottom: 0, padding: '16px 22px 18px',
                  background: 'linear-gradient(180deg, rgba(5,6,15,0) 0%, rgba(5,6,15,0.88) 55%, rgba(5,6,15,0.97) 100%)',
                  display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between',
                }}>
                  <div>
                    <div style={{ fontSize: 34, fontWeight: 900, color: '#fff' }}>{m.mapName}</div>
                    <div style={{ fontSize: 20, color: CYAN, marginTop: 2 }}>第 {m.index} 期 · {m.dateRange}</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: 26, fontWeight: 800, color: '#FFC14D' }}>{Math.max(m.pass, 15)}/{m.roster}</div>
                    <div style={{ fontSize: 16, color: 'rgba(255,255,255,0.5)' }}>达标/名单</div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* 标题：叠完之后压上 */}
      <div style={{
        position: 'absolute', top: 96, left: 54,
        opacity: titleIn * (1 - gridPhase), transform: `translateY(${(1 - titleIn) * -40}px) scale(${titleScale})`, transformOrigin: 'left top',
      }}>
        <div style={{ fontSize: 22, letterSpacing: 7, color: CYAN }}>YANMEN · ANNUAL REPORT</div>
        <div style={{ fontSize: 112, fontWeight: 900, color: '#fff', lineHeight: 1.05, marginTop: 6, textShadow: `0 0 34px ${CYAN}66` }}>
          演门
        </div>
        <div style={{ width: 280, height: 5, background: MAGENTA, marginTop: 10, boxShadow: `0 0 18px ${MAGENTA}` }} />
        <div style={{ fontSize: 23, color: 'rgba(190,230,255,0.75)', marginTop: 6 }}>47 期 · 45 张图 · 3687 次打卡</div>
      </div>

      {/* 进度提示 */}
      {frame >= START && frame < FAN_AT && (
        <div style={{ position: 'absolute', left: 54, bottom: 120 }}>
          <div style={{ fontSize: 58, fontWeight: 900, color: '#fff', fontVariantNumeric: 'tabular-nums' }}>
            第 {current.index} <span style={{ fontSize: 24, color: CYAN }}>期</span>
          </div>
          <div style={{ fontSize: 24, color: 'rgba(255,255,255,0.6)', marginTop: 2 }}>{current.mapName}</div>
          <div style={{ width: 280, height: 4, background: 'rgba(255,255,255,0.12)', marginTop: 12 }}>
            <div style={{ width: `${(shown / ALL.length) * 100}%`, height: '100%', background: `linear-gradient(90deg, ${CYAN}, ${MAGENTA})` }} />
          </div>
        </div>
      )}

      {/* 汇聚边框 */}
      {frame > FAN_AT + 10 && (
        <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
          <defs>
            <linearGradient id="borderGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={CYAN} /><stop offset="50%" stopColor={MAGENTA} /><stop offset="100%" stopColor="#FFC14D" />
            </linearGradient>
            <filter id="borderGlow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="6" result="b" />
              <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
          </defs>
          <rect x={196} y={538} width={688} height={884} rx={26} fill="none" stroke="url(#borderGrad)" strokeWidth={3}
            filter="url(#borderGlow)" strokeDasharray={2 * (688 + 884)}
            strokeDashoffset={interpolate(frame, [FAN_AT + 14, FAN_AT + 54], [2 * (688 + 884), 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}
            opacity={0.9} />
        </svg>
      )}

      {/* 网格阶段：大数字统计 */}
      {frame > FAN_AT + 4 && (
        <div
          style={{
            position: 'absolute',
            top: 150,
            left: 0,
            right: 0,
            opacity: gridPhase,
            transform: `translateY(${(1 - gridPhase) * 30}px)`,
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'flex-end', gap: 0 }}>
            {[
              { n: '47', u: '期', c: '#FFC14D' },
              { n: '45', u: '张图', c: '#00E5FF' },
              { n: '3687', u: '次打卡', c: '#FF2BD6' },
            ].map((x, i) => (
              <div key={x.u} style={{ display: 'flex', alignItems: 'flex-end' }}>
                {i > 0 && <div style={{ width: 2, height: 92, background: 'rgba(255,255,255,0.14)', margin: '0 34px 12px' }} />}
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: 104, fontWeight: 900, color: x.c, lineHeight: 1, fontVariantNumeric: 'tabular-nums', textShadow: `0 0 40px ${x.c}66` }}>
                    {x.n}
                  </div>
                  <div style={{ fontSize: 26, color: 'rgba(255,255,255,0.62)', marginTop: 8, letterSpacing: 2 }}>{x.u}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {frame > FAN_AT + 40 && (
        <div style={{ position: 'absolute', left: 0, right: 0, top: 1458, textAlign: 'center', opacity: interpolate(frame, [FAN_AT + 44, FAN_AT + 66], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) }}>
          <div style={{ fontSize: 40, fontWeight: 900, color: '#fff', letterSpacing: 2 }}>
            47 期，汇聚成<span style={{ color: '#FFC14D' }}>演门</span>
          </div>
          <div style={{ fontSize: 20, color: 'rgba(190,230,255,0.6)', letterSpacing: 6, marginTop: 8 }}>ALL MAPS · ALL MEMORIES</div>
        </div>
      )}

      {/* 音效 */}
      {ALL.map((m, i) => (i % 3 === 0 && frame >= START + i * STEP ? (
        <Sequence key={`s${i}`} from={Math.round(START + i * STEP)} durationInFrames={8}>
          <Audio src={staticFile('sfx/tick.wav')} volume={0.08} playbackRate={0.9 + (i % 5) * 0.04} />
        </Sequence>
      ) : null))}
      <Sequence from={8} durationInFrames={20}>
        <Audio src={staticFile('sfx/thump.wav')} volume={0.3} />
      </Sequence>
      <Sequence from={TITLE_AT} durationInFrames={20}>
        <Audio src={staticFile('sfx/thump.wav')} volume={0.35} />
      </Sequence>
      <Sequence from={FAN_AT} durationInFrames={25}>
        <Audio src={staticFile('sfx/whoosh.wav')} volume={0.22} />
      </Sequence>

      <AbsoluteFill style={{ background: 'radial-gradient(circle at 50% 40%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.55) 100%)', pointerEvents: 'none' }} />
    </AbsoluteFill>
  );
};
