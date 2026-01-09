
import React from 'react';
import { Zap, Cpu, Target } from 'lucide-react';
import { Principle } from '../types';

export const MUSK_PRINCIPLES: Principle[] = [
  {
    id: 'first-principles',
    title: '第一性原理',
    subtitle: '思维的底层架构',
    description: '将事物拆解为物理规律允许的最基本真理，从而打破类比思维的局限。',
    icon: React.createElement(Zap, { className: "w-6 h-6 text-yellow-400" })
  },
  {
    id: 'engineering-algorithm',
    title: '工程演算法',
    subtitle: '极致执行的五步法',
    description: "从质疑需求到自动化，马斯克总结的系统优化闭环。",
    icon: React.createElement(Cpu, { className: "w-6 h-6 text-blue-400" })
  },
  {
    id: 'high-agency',
    title: '高主观能动性',
    subtitle: '意志与责任感',
    description: '不接受现状，坚信只要不违反物理定律，一切困难皆可逾越。',
    icon: React.createElement(Target, { className: "w-6 h-6 text-red-400" })
  }
];
