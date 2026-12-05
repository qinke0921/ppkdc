import React from 'react';
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';

const CYAN = '#00E5FF';
const GOLD = '#FFC14D';
const MAGENTA = '#FF2BD6';
const FONT = '"PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif';

const SHOTS = [
  { src: 'assets/battle-1.jpg', map: '秘密机关的威胁', time: '1:39.54' },
  { src: 'assets/battle-2.jpg', map: '神殿', time: '1:58.59' },
];

const BEAT = 150;
export const BATTLE_LEN = BEAT * SHOTS.length;

// 名单区域（相对坐标，0-1）
const NAME_BOX = { left: 0.222, top: 0.29, width: 0.30, height: 0.71 };
const ROW1 = { left: 0.035, top: 0.195, width: 0.93, height: 0.09 };

export const BattleShowcase: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const head = spring({ frame: frame - 4, fps, config: { damping: 200 } });

  return (
    <AbsoluteFill style={{ background: '#05060F', fontFamily: FONT, overflow: 'hidden' }}>
      <AbsoluteFill
        style={{
          background: 'radial-gradient(circle at 50% 25%, rgba(80,26,140,0.6) 0%, rgba(8,5,20,0.96) 55%, #05060F 100%)',
        }}
      />

      <div style={{ position: 'absolute', top: 74, left: 54, right: 54, opacity: head, transform: `translateY(${(1 - head) * 20}px)` }}>
        <div style={{ fontSize: 21, letterSpacing: 7, color: CYAN }}>BATTLE HIGHLIGHTS</div>
        <div style={{ fontSize: 62, fontWeight: 900, color: '#fff', marginTop: 6 }}>
          徒弟实战风采：<span style={{ color: GOLD }}>shun - 暴揍主演</span>
        </div>
      </div>

      <div style={{ position: 'absolute', top: 268, left: 0, right: 0 }}>
        {SHOTS.map((s, i) => {
          const start = i * BEAT;
          const op = i === 0
            ? interpolate(frame, [0, 10], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
            : interpolate(frame, [start, start + 14], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
          const out = i === SHOTS.length - 1
            ? 1
            : interpolate(frame, [start + BEAT - 14, start + BEAT], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
          const enter = spring({ frame: frame - start - 6, fps, config: { damping: 22, stiffness: 90 } });
          const scale = interpolate(enter, [0, 1], [0.94, 1]);
          const w = 1040;
          const h = w * (1280 / 2774);

          return (
            <div key={s.src} style={{ position: 'absolute', left: '50%', top: 0, width: w, height: h, marginLeft: -w / 2, opacity: Math.min(op, out) }}>
              <div style={{ position: 'absolute', inset: 0, borderRadius: 18, overflow: 'hidden', transform: `scale(${scale})`, border: '1px solid rgba(0,229,255,0.3)', boxShadow: '0 20px 60px rgba(0,0,0,0.55)' }}>
                <Img src={staticFile(s.src)} style={{ width: '100%', height: '100%', display: 'block' }} />

                {/* 其余人名字打码 */}
                <div
                  style={{
                    position: 'absolute',
                    left: `${NAME_BOX.left * 100}%`,
                    top: `${NAME_BOX.top * 100}%`,
                    width: `${NAME_BOX.width * 100}%`,
                    height: `${NAME_BOX.height * 100}%`,
                    backdropFilter: 'blur(8px)',
                    WebkitBackdropFilter: 'blur(8px)',
                    background: 'rgba(12,10,26,0.18)',
                  }}
                />

                {/* 第一行高亮 */}
                <div
                  style={{
                    position: 'absolute',
                    left: `${ROW1.left * 100}%`,
                    top: `${ROW1.top * 100}%`,
                    width: `${ROW1.width * 100}%`,
                    height: `${ROW1.height * 100}%`,
                    border: `3px solid ${GOLD}`,
                    borderRadius: 10,
                    boxShadow: `0 0 26px ${GOLD}88, inset 0 0 26px ${GOLD}22`,
                  }}
                />
              </div>

              <div style={{ position: 'absolute', left: 0, right: 0, top: h + 26, textAlign: 'center' }}>
                <div style={{ fontSize: 44, fontWeight: 900, color: '#fff' }}>
                  芒果Shun <span style={{ color: GOLD }}>{s.time}</span>
                </div>
                <div style={{ fontSize: 24, color: 'rgba(190,230,255,0.75)', marginTop: 6 }}>
                  {s.map} · 第 1 名
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 420, textAlign: 'center' }}>
        <div style={{ fontSize: 46, fontWeight: 900, color: '#fff', letterSpacing: 2 }}>
          两场比赛 · <span style={{ color: GOLD }}>两次第一</span>
        </div>
        <div style={{ fontSize: 26, color: 'rgba(190,230,255,0.7)', marginTop: 12, letterSpacing: 3 }}>
          shun 用成绩说话
        </div>
      </div>

      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 150, textAlign: 'center' }}>
        <div style={{ fontSize: 28, color: 'rgba(255,255,255,0.55)' }}>
          其余徒弟名字已做模糊处理
        </div>
      </div>

      <AbsoluteFill style={{ background: 'radial-gradient(circle at 50% 40%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.55) 100%)', pointerEvents: 'none' }} />
    </AbsoluteFill>
  );
};
