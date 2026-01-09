
import React from 'react';
import { 
  Cpu, 
  Rocket, 
  Zap, 
  Brain, 
  Target, 
  Repeat, 
  Trash2, 
  FastForward 
} from 'lucide-react';
import { Principle } from './types';

export const MUSK_PRINCIPLES: Principle[] = [
  {
    id: 'first-principles',
    title: '第一性原理',
    subtitle: '基于物理学的推理',
    description: '将事物拆解为最基本的真理，然后从头开始推理。永远不要通过类比来思考。',
    icon: <Zap className="w-6 h-6 text-yellow-400" />
  },
  {
    id: 'engineering-algorithm',
    title: '工程演算法',
    subtitle: '卓越设计的五个步骤',
    description: "马斯克用于建造从火箭到汽车的一切事物的严密流程。",
    steps: [
      '1. 让需求不再愚蠢。',
      '2. 尝试删除多余的部分或流程。',
      '3. 简化或优化。',
      '4. 加速迭代周期。',
      '5. 自动化。'
    ],
    icon: <Cpu className="w-6 h-6 text-blue-400" />
  },
  {
    id: 'high-agency',
    title: '高主观能动性',
    subtitle: '寻找出路的意志',
    description: '当目标在物理定律范围内时，拒绝接受“不”作为答案，坚信总有办法实现。',
    icon: <Target className="w-6 h-6 text-red-400" />
  },
  {
    id: 'delete-rules',
    title: '删除陈旧规则',
    subtitle: '挑战所有限制',
    description: '需求应来自具体的人而非部门。如果你找不到负责某项规则的人，那么这项规则就不应存在。',
    icon: <Trash2 className="w-6 h-6 text-purple-400" />
  }
];

export const THE_ALGORITHM_DETAIL = [
  {
    title: "1. 让需求不再愚蠢",
    desc: "每一项需求在某种程度上都是愚蠢的。在尝试解决问题之前，先质疑需求本身是否合理。",
    icon: <Brain className="w-8 h-8" />
  },
  {
    title: "2. 删除部分或流程",
    desc: "如果你没有把删掉的内容再加回至少10%，说明你删得还不够彻底。",
    icon: <Trash2 className="w-8 h-8" />
  },
  {
    title: "3. 简化或优化",
    desc: "不要去优化那些本就不该存在的东西。第二步必须先于第三步执行。",
    icon: <Zap className="w-8 h-8" />
  },
  {
    title: "4. 加速迭代周期",
    desc: "行动要快。但如果你还没有充分简化，就不要盲目求快。",
    icon: <FastForward className="w-8 h-8" />
  },
  {
    title: "5. 自动化",
    desc: "这是最后一步。永远不要去自动化一个未经人工简化和优化的流程。",
    icon: <Repeat className="w-8 h-8" />
  }
];
