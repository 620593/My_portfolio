export interface Project {
  id: string;
  title: string;
  subtitle: string;
  badgeType: 'cyan' | 'purple' | 'pink';
  image: string;
  alt: string;
  description: string;
  approach: string;
  outcome: string;
  architecture: string[];
  tags: string[];
  githubUrl?: string;
  demoUrl?: string;
  demoLabel?: string;
  evidenceUrl?: string;
  note?: string;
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
  description: string;
  icon?: string;
}
