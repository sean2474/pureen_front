import {defineRouting} from 'next-intl/routing';
import { LOCALES } from './languages';
 
export const routing = defineRouting({
  // A list of all locales that are supported
  locales: LOCALES,
 
  // Used when no locale matches
  defaultLocale: LOCALES[0],
  localeDetection: true,
});