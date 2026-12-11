export type ProjectCategory = 'android' | 'web' | 'desktop' | 'tool';

export type ProjectStatus = 'stable' | 'experimental' | 'development';

export interface ProjectHighlight {
  title: string;
  desc: string;
}

export interface Project {
  id: string;
  name: string;
  tagline: {
    pt: string;
    en: string;
  };
  description: {
    pt: string;
    en: string;
  };
  category: ProjectCategory;
  status: ProjectStatus;
  version: string;
  platform: string;
  license: string;
  openSource: boolean;
  isFeatured: boolean;
  icon: string;
  banner?: string;
  screenshots?: string[];
  technologies: string[];
  features: {
    pt: string[];
    en: string[];
  };
  highlights: {
    pt: ProjectHighlight[];
    en: ProjectHighlight[];
  };
  links: {
    github?: string;
    releases?: string;
    download?: string;
    website?: string;
    internalRoute?: string;
  };
}
