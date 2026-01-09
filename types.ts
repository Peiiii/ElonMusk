
import React from 'react';

export interface Principle {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  steps?: string[];
  icon: React.ReactNode;
}

export enum Section {
  HOME = 'home',
  ALGORITHM = 'algorithm',
  FIRST_PRINCIPLES = 'first_principles',
  HIGH_AGENCY = 'high_agency',
  SOLVER = 'solver',
  CASES = 'cases',
  WISDOM = 'wisdom',
  REFACTOR = 'refactor'
}

export interface Quote {
  id: string;
  text: string;
  category: 'ENGINEERING' | 'RISK' | 'LEARNING' | 'VISION';
  context: string;
  insight: string;
}

export interface RefactorResult {
  conventional: string;
  muskStyle: string;
  logicShift: string;
}

export interface SolverHistory {
  id: string;
  problem: string;
  solution: any;
  date: string;
}

export interface DeconstructionResult {
  baseMaterials: {
    name: string;
    proportion: string;
    costEstimate: string;
  }[];
  physicalLaws: string[];
  innovationPivot: string;
}
