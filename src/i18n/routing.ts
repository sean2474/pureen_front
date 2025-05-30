import {defineRouting} from 'next-intl/routing';
import { languages } from './languages';
 
export const routing = defineRouting({
  // A list of all locales that are supported
  locales: languages,
 
  // Used when no locale matches
  defaultLocale: languages[0],
  localeDetection: true,
});