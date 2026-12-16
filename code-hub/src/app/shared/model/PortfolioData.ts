import { Experience } from './Experience';
import { Project } from './Project';
import { SocialLink } from './SocialLink';

export interface Profile {
  name: string;
  role: string;
  avatar: string;
}

export interface SkillCategory {
  category: string;
  items: string;
}

export interface AboutInfo {
  description: string;
  skills: SkillCategory[];
}

export interface PortfolioData {
  source: string;
  profile: Profile;
  socialLinks: SocialLink[];
  about: AboutInfo;
  projects: Project[];
  experiences: Experience[];
}
