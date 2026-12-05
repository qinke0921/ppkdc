import React from 'react';
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';

const CYAN = '#00E5FF';
const GOLD = '#FFC14D';
const MAGENTA = '#FF2BD6';
const FONT = '"PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif';

type Mark = [number, number, number, number]; // cx cy rx ry
type App = { src: string; w: number; h: number; caption: string; marks: Mark[] };

const APPS: App[] = [
  {
    src: 'assets/app-1.webp', w: 814, h: 1360,
    caption: '个人主页 · 定线与判定',
    marks: [[400, 430, 340, 120], [640, 1245, 150, 60]],
  },
  {
    src: 'assets/app-2.webp', w: 788, h: 1160,
    caption: '进步曲线 · 目标线',
    marks: [[640, 720, 150, 130]],
  },
  {
    src: 'assets/app-3.webp', w: 808, h: 1504,
    caption: '任务历史 · 四态统计',
    marks: [[400, 175, 330, 95]],
  },
];

const BEAT = 110;
const TOTAL = BEAT * APPS.length;

export const MiniApp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const head = spring({ frame: frame - 4, fps, config: { damping: 200 } });
  const copy1 = interpolate(frame, [30, 48], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const copy2 = interpolate(frame, [48, 68], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ background: '#05060F', fontFamily: FONT, overflow: 'hidden' }}>
      <AbsoluteFill
        style={{
          background: 'radial-gradient(circle at 50% 28%, rgba(70,24,130,0.55) 0%, rgba(8,5,20,0.96) 55%, #05060F 100%)',
        }}
      />

      <div style={{ position: 'absolute', top: 78, left: 54, right: 54, opacity: head, transform: `translateY(${(1 - head) * 20}px)` }}>
        <div style={{ fontSize: 21, letterSpacing: 7, color: CYAN }}>MINI PROGRAM</div>
        <div style={{ fontSize: 62, fontWeight: 900, color: '#fff', marginTop: 6, textShadow: `0 0 26px ${CYAN}55` }}>
          小程序 · 记录每一次进步
        </div>
      </div>

      {/* 截图轮播 */}
      <div style={{ position: 'absolute', top: 286, left: 0, right: 0, bottom: 470 }}>
        {APPS.map((a, i) => {
          const start = i * BEAT;
          const op = i === 0
            ? interpolate(frame, [0, 10], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
            : interpolate(frame, [start, start + 12], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
          const out = i === APPS.length - 1
            ? 1
            : interpolate(frame, [start + BEAT - 12, start + BEAT], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
          const h = 860;
          const w = (a.w / a.h) * h;
          return (
            <div key={a.src} style={{ position: 'absolute', left: '50%', top: 0, width: w, height: h, marginLeft: -w / 2, opacity: Math.min(op, out) }}>
              <div style={{ position: 'absolute', left: 0, right: 0, top: -46, textAlign: 'center', fontSize: 26, color: GOLD, letterSpacing: 2 }}>
                {a.caption}
              </div>
              <div style={{ position: 'absolute', inset: 0, borderRadius: 26, overflow: 'hidden', border: '1px solid rgba(0,229,255,0.35)', boxShadow: '0 20px 60px rgba(0,0,0,0.55)' }}>
                <Img src={staticFile(a.src)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <svg viewBox={`0 0 ${a.w} ${a.h}`} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
                {a.marks.map((m, j) => {
                  const p = interpolate(frame, [start + 24 + j * 12, start + 48 + j * 12], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
                  const per = Math.PI * 2 * Math.max(m[2], m[3]);
                  return (
                    <ellipse
                      key={j}
                      cx={m[0]} cy={m[1]} rx={m[2]} ry={m[3]}
                      fill="none" stroke={CYAN} strokeWidth={5}
                      strokeDasharray={per} strokeDashoffset={(1 - p) * per}
                      style={{ filter: `drop-shadow(0 0 10px ${CYAN})` }}
                      opacity={0.95}
                    />
                  );
                })}
              </svg>
            </div>
          );
        })}
      </div>

      {/* 文案 */}
      <div style={{ position: 'absolute', left: 54, right: 54, bottom: 300, textAlign: 'center' }}>
        <div style={{ fontSize: 40, fontWeight: 800, color: '#fff', opacity: copy1, transform: `translateY(${(1 - copy1) * 16}px)` }}>
          一周一图，细致讲解，全员刷图
        </div>
        <div style={{ fontSize: 28, color: 'rgba(190,230,255,0.78)', marginTop: 16, opacity: copy2, transform: `translateY(${(1 - copy2) * 16}px)` }}>
          小程序记录陪伴，每一次进步都有迹可循
        </div>
        <div style={{ width: 220, height: 3, background: `linear-gradient(90deg, transparent, ${MAGENTA}, transparent)`, margin: '24px auto 0', opacity: copy2 }} />
      </div>

      <AbsoluteFill style={{ background: 'radial-gradient(circle at 50% 40%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.55) 100%)', pointerEvents: 'none' }} />
    </AbsoluteFill>
  );
};

export const MINIAPP_LEN = TOTAL;
