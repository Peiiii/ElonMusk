
import React from 'react';
import { Rocket, Zap } from 'lucide-react';

export const CASE_STUDIES_DATA = [
  {
    company: 'SpaceX',
    title: '猎鹰9号垂直回收',
    challenge: '轨道发射的成本极高，因为火箭在使用一次后就会被丢弃。',
    application: '通过第一性原理重新审视火箭推进剂和结构成本。结论：原材料成本仅占总成本的2%左右。核心在于：重复利用。',
    result: '实现了人类历史上首次商业火箭垂直回收，发射成本降低了近 90%。',
    icon: React.createElement(Rocket, { className: "w-8 h-8 text-blue-400" })
  },
  {
    company: 'Tesla',
    title: 'Model 3 生产地狱',
    challenge: '传统的汽车组装依赖大量的人工和极度复杂的流水线。',
    application: '应用五步法：删除了多余的线束；在尝试自动化（第五步）之前先进行了大量的流程简化（第三步）。',
    result: '成功突破周产 5000 辆的目标，让 Tesla 摆脱破产危机。',
    icon: React.createElement(Zap, { className: "w-8 h-8 text-yellow-400" })
  }
];
