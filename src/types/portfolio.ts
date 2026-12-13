export type Language = "en-US" | "es-ES";

export type LocalizedText = Record<Language, string>;

export type TechCategory = "frontend" | "backend" | "databases" | "tools";

export interface TechItem {
  id: string;
  name: string;
  category: TechCategory;
  iconPath?: string;
}

export interface TimelineEntry {
  id: string;
  type: "work" | "education";
  period: LocalizedText;
  role: LocalizedText;
  organization: string;
  location: LocalizedText;
  description: LocalizedText;
  highlights: Record<Language, string[]>;
  isCurrent?: boolean;
}

export interface ProjectTheme {
  background: string;
  heading: string;
  accent: string;
  text: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  name: string;
  date: LocalizedText;
  roles: Record<Language, string[]>;
  githubUrl?: string;
  deployUrl?: string;
  isPrivateRepo?: boolean;
  summary: LocalizedText;
  details: LocalizedText;
  techStack: string[];
  images?: {
    primary: string;
    secondary?: string;
    altPrimary: LocalizedText;
    altSecondary?: LocalizedText;
  };
  theme: ProjectTheme;
}

export interface OtherProjectItem {
  id: string;
  name: string;
  year: string;
  description: LocalizedText;
  techStack: string[];
  images: [string, string];
  theme: ProjectTheme;
}

export interface ContactFormValues {
  user_name: string;
  user_phone: string;
  user_email: string;
  message: string;
  honeypot: string;
}

export type ContactFormErrors = Partial<Record<keyof ContactFormValues, string>>;

export type ContactFormStatus = "idle" | "submitting" | "success" | "error";
