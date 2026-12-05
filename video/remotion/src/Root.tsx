import React from 'react';
import { Composition } from 'remotion';
import { Sample } from './Sample';
import { WeekRecap } from './WeekRecap';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Sample"
        component={Sample}
        durationInFrames={180}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{}}
      />
      <Composition
        id="WeekRecap"
        component={WeekRecap}
        durationInFrames={150}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{
          index: 12,
          mapName: '铃鹿赛道',
          dateRange: '2025.12.01 - 12.07',
          difficulty: 'L3',
          image: 'assets/map-suzuka.jpg',
          top: [
            { name: '炜', time: '1:36.77', line: '主力', status: 'passed' },
            { name: 'Rapper', time: '1:37.23', line: '主力', status: 'passed' },
            { name: '唯一', time: '1:37.23', line: '主力', status: 'passed' },
          ],
          joined: 22,
          roster: 31,
          passed: 13,
          absent: 9,
        }}
      />
    </>
  );
};
