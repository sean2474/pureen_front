import { Language } from "@/i18n/languages";

export interface ProgramInfo {
  id: string;
  title: string;
  subtitle: string;
  heroImage: string;
  description: string[];
}

export type HeroSection = {
  type: 'hero';
  title: string;
  subTitle?: string;
  description: string[] | string;
  imagePath?: string;
};

export type AboutSection = {
  type: 'about';
  title: string;
  subtitle?: string;
  content: string;
  image?: string;
};

export type ImageSection = {
  type: 'image';
  imagePath: string;
};

export type KeyPointsSection = {
  type: 'keyPoints';
  title: string;
  subtitle?: string;
  points: { title?: string; content: string }[];
  bulletStyle?: 'bullet' | 'number' | 'check' | 'none';
};

export type FeatureGridSection = {
  type: 'featureGrid';
  title: string;
  subtitle?: string;
  content?: string;
  features: { title: string; description?: string; icon?: string; image?: string }[];
  columns?: number;
};

export type ProcessStepsSection = {
  type: 'processSteps';
  title: string;
  subtitle?: string;
  steps: { 
    step?: number; 
    title: string; 
    description: string; 
  }[];
};

export type TreatmentStepsSection = {
  type: 'treatmentSteps';
  title: string;
  steps: { 
    step?: number; 
    title: string; 
    subtitle?: string;
    description: string; 
    image?: string;
    imagePath?: string;
  }[];
};

export type TargetConditionsSection = {
  type: 'targetConditions';
  title: string;
  conditions: { title: string; description: string; icon?: string }[];
};

export type SpecialFeatureSection = {
  type: 'specialFeature';
  title: string;
  subtitle?: string;
  content: string;
  imagePath?: string;
  imagePosition?: 'left' | 'right';
};

export type ComparisonTableSection = {
  type: 'comparisonTable';
  title: string;
  subtitle?: string;
  items: { title: string; left?: string; right?: string; description?: string; features: string[] }[];
  images?: string[];
};

export type BeforeAfterSection = {
  type: 'beforeAfter';
  title: string;
  subtitle?: string;
  items: { title: string; before: string; after: string }[];
};

export type PrecautionsSection = {
  type: 'precautions';
  title: string;
  precautions: { content: string }[];
};

export type FaqSection = {
  type: 'faq';
  title: string;
  faqs: { question: string; answer: string }[];
};

// 프로그램 섹션 Union 타입
export type ProgramSection = 
  | HeroSection
  | AboutSection
  | ImageSection
  | KeyPointsSection
  | FeatureGridSection
  | ProcessStepsSection
  | TreatmentStepsSection
  | TargetConditionsSection
  | SpecialFeatureSection
  | ComparisonTableSection
  | BeforeAfterSection
  | PrecautionsSection
  | FaqSection;

// 프로그램 데이터 타입 (기본 정보 + 섹션 리스트)
export type Program = ProgramInfo & {
  sections: ProgramSection[];
};

export type ProgramWithLanguage = Map<Language, Program>;

// 타입과 서브타입에 따른 프로그램 매핑 인터페이스
export interface ProgramTypeMap {
  [type: string]: {
    [subType: string]: ProgramSection;
  };
}
