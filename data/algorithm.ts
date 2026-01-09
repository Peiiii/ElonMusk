
import React from 'react';
import { Brain, Trash2, Zap, FastForward, Repeat } from 'lucide-react';

export const THE_ALGORITHM_DETAIL = [
  {
    title: "1. 让需求不再愚蠢",
    desc: "质疑一切需求。谁提出的？为什么？如果是部门提出的，部门不能负责，必须找到具体的人。",
    icon: React.createElement(Brain, { className: "w-8 h-8" })
  },
  {
    title: "2. 删减流程",
    desc: "尽量减少零件和步骤。如果你最后没有把删掉的内容再加回10%，说明你删得还不够彻底。",
    icon: React.createElement(Trash2, { className: "w-8 h-8" })
  },
  {
    title: "3. 简化与优化",
    desc: "不要去优化那些本就不该存在的东西。这是最常见的错误。",
    icon: React.createElement(Zap, { className: "w-8 h-8" })
  },
  {
    title: "4. 加速迭代",
    desc: "在完成了前三步的基础上，拼命加快周期。速度本身就是一种防御。",
    icon: React.createElement(FastForward, { className: "w-8 h-8" })
  },
  {
    title: "5. 自动化",
    desc: "最后才是自动化。不要自动化一个愚蠢的流程。",
    icon: React.createElement(Repeat, { className: "w-8 h-8" })
  }
];
