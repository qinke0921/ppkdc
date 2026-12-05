import React from 'react';
import { Composition } from 'remotion';
import { Sample } from './Sample';
import { WeekRecap } from './WeekRecap';
import { FullVideo } from './FullVideo';
import { EndCard } from './EndCard';
import { Highlight } from './Highlight';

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
          submitted: [
            { name: "炜", time: '1:36.77', status: 'passed' },
            { name: "Rapper", time: '1:37.23', status: 'passed' },
            { name: "唯一", time: '1:37.23', status: 'passed' },
            { name: "贺岁", time: '1:37.61', status: 'passed' },
            { name: "崽崽", time: '1:37.63', status: 'passed' },
            { name: "空空", time: '1:37.91', status: 'over' },
            { name: "东仔", time: '1:37.99', status: 'passed' },
            { name: "虎", time: '1:38.38', status: 'passed' },
            { name: "橘哥", time: '1:38.41', status: 'passed' },
            { name: "超级瑞", time: '1:38.45', status: 'passed' },
            { name: "凌乱", time: '1:38.53', status: 'over' },
            { name: "龙舌兰", time: '1:38.55', status: 'over' },
            { name: "听风", time: '1:38.73', status: 'over' },
            { name: "开心", time: '1:38.87', status: 'passed' },
            { name: "柚子", time: '1:39.15', status: 'passed' },
            { name: "左撇子", time: '1:39.25', status: 'over' },
            { name: "梦想", time: '1:39.43', status: 'passed' },
            { name: "张跃", time: '1:39.55', status: 'over' },
            { name: "整景儿", time: '1:39.71', status: 'passed' },
            { name: "仓仓", time: '1:39.97', status: 'passed' },
            { name: "小楼", time: '1:39.97', status: 'over' },
            { name: "爱笑", time: '1:40.23', status: 'passed' }
          ],
          joined: 22,
          roster: 31,
          total: 47,
          passed: 15,
          absent: 9,
        }}
      />
      <Composition
        id="EndCard"
        component={EndCard}
        durationInFrames={120}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{}}
      />
      <Composition
        id="Highlight"
        component={Highlight}
        durationInFrames={2206}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{}}
      />
      <Composition
        id="Full"
        component={FullVideo}
        durationInFrames={6222}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{}}
      />
    </>
  );
};
