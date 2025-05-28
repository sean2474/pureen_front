/**
 * Common types for device programs
 */

export interface DeviceHeroData {
  mainTitle: string;
  subTitle?: string;
  description: string[] | string;
  deviceImage?: string;
}

export interface DeviceAboutData {
  title: string;
  content: string;
}

export interface DeviceStep {
  step: number;
  title: string;
  image?: string;
}

export interface DeviceTargetCondition {
  title: string;
  description?: string;
}

export interface DeviceFeature {
  title: string;
  subtitle?: string;
  content: string;
  image?: string;
  imagePosition?: 'left' | 'right';
}

export interface DeviceFAQ {
  question: string;
  answer: string;
}

/**
 * Main device program data structure
 */
export interface DeviceProgramData {
  id: string;
  type: string;
  subType: string;
  
  // Main sections
  hero: DeviceHeroData;
  aboutSection?: DeviceAboutData;
  processSteps?: DeviceStep[];
  advantages?: string[];
  targetConditions?: DeviceTargetCondition[];
  specialFeatures?: DeviceFeature[];
  faqs?: DeviceFAQ[];
  
  // Optional metadata
  externalLinks?: {
    label: string;
    url: string;
  }[];
}
