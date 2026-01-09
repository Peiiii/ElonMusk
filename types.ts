
import React from 'react';

export interface Principle {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  steps?: string[];
  icon: React.ReactNode;
}

export interface Message {
  role: 'user' | 'ai';
  content: string;
  timestamp: Date;
}

export enum Section {
  HOME = 'home',
  ALGORITHM = 'algorithm',
  FIRST_PRINCIPLES = 'first_principles',
  SOLVER = 'solver',
  CASES = 'cases'
}

export interface SolverHistory {
  id: string;
  problem: string;
  solution: any;
  date: string;
}
