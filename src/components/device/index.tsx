import { ProgramSection } from '@/types/program';
import { DeviceAbout } from './about';
import { DeviceKeyPoints } from './keypoints';
import { DeviceProcessSteps } from './process-steps';
import { DeviceTreatmentSteps } from './treatment-steps';
import { DeviceTargetConditions } from './target-conditions';
import { DeviceSpecialFeature } from './special-feature';
import { DeviceComparisonTable } from './comparison-table';
import { DeviceFeatureGrid } from './feature-grid';
import { DeviceBeforeAfter } from './before-after';
import { DeviceImage } from './image';
import { DevicePrecautions } from './precautions';
import { DeviceFAQ } from './faq';
import { DeviceHero } from './hero';

export const DeviceSection = ({ section, bgColor }: { section: ProgramSection; bgColor?: string }) => {
  switch (section.type) {
    case 'hero':
      return <DeviceHero {...section} bgColor={bgColor} />;
    case 'about':
      return <DeviceAbout {...section} bgColor={bgColor} />;
    case 'keyPoints':
      return <DeviceKeyPoints {...section} bgColor={bgColor} />;
    case 'processSteps':
      return <DeviceProcessSteps {...section} bgColor={bgColor} />;
    case 'treatmentSteps':
      return <DeviceTreatmentSteps {...section} bgColor={bgColor} />;
    case 'targetConditions':
      return <DeviceTargetConditions {...section} bgColor={bgColor} />;
    case 'specialFeature':
      return <DeviceSpecialFeature {...section} bgColor={bgColor} />;
    case 'comparisonTable':
      return <DeviceComparisonTable {...section} bgColor={bgColor} />;
    case 'featureGrid':
      return <DeviceFeatureGrid {...section} bgColor={bgColor} />;
    case 'image':
      return <DeviceImage {...section} bgColor={bgColor} />;
    case 'beforeAfter':
      return <DeviceBeforeAfter {...section} bgColor={bgColor} />;
    case 'precautions':
      return <DevicePrecautions {...section} bgColor={bgColor} />;
    case 'faq':
      return <DeviceFAQ {...section} bgColor={bgColor} />;
    default:
      return null;
  }
};