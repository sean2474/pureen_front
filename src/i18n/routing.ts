import {defineRouting} from 'next-intl/routing';
 
export const routing = defineRouting({
  // A list of all locales that are supported
  locales: ['kr', 'en'],
 
  // Used when no locale matches
  defaultLocale: 'kr',
  localeDetection: false,
});