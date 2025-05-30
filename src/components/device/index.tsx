import { ProgramSection } from '@/types/program';
import { DeviceAbout } from './DeviceAbout';
import { DeviceKeyPoints } from './DeviceKeyPoints';
import { DeviceProcessSteps } from './DeviceProcessSteps';
import { DeviceTreatmentSteps } from './DeviceTreatmentSteps';
import { DeviceTargetConditions } from './DeviceTargetConditions';
import { DeviceSpecialFeature } from './DeviceSpecialFeature';
import { DeviceComparisonTable } from './DeviceComparisonTable';
import { DeviceFeatureGrid } from './DeviceFeatureGrid';
import { DeviceBeforeAfter } from './DeviceBeforeAfter';
import { DeviceImage } from './DeviceImage';
import { DevicePrecautions } from './DevicePrecautions';
import { DeviceFAQ } from './DeviceFAQ';
import { DeviceHero } from './DeviceHero';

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