import { ReactNode } from 'react';

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  version: string;
  badgeType: 'cyan' | 'purple' | 'pink';
  icon: string;
  image?: string;
  description: string;
  fullDetails?: string;
  bullets?: string[];
  tags: string[];
  githubUrl?: string;
  demoUrl?: string;
  metrics?: string;
}

export interface EducationItem {
  period: string;
  title: string;
  institution: string;
  grade: string;
  status: 'active' | 'completed';
  icon: string;
  description?: string;
}

export interface SkillCategory {
  category: string;
  colorTheme: 'cyan' | 'purple' | 'pink';
  skills: string[];
}

export interface Milestone {
  id: string;
  title: string;
  badge: string;
  subtitle: string;
  icon: string;
  colorTheme: 'cyan' | 'purple' | 'pink';
}

export interface LeadershipItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  description?: string;
  bullets?: string[];
  icon?: string;
}

export interface TerminalLog {
  id: string;
  command: string;
  output: string | ReactNode;
  timestamp: string;
  type: 'cmd' | 'system' | 'error' | 'success';
}
