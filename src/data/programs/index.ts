import { rejuranData } from './rejuran';
import { skinBotoxData } from './skinbotox';
import { thermageData } from './thermage';
import { agnesData } from './agnes';
import { eyeUltheraData } from './eye-ulthera';
import { ultheraData } from './ulthera';
import { juveLookData } from './juve-look';
import { gmaxProData } from './gmax-pro';
import { gvLaserData } from './gv-laser';
import { clearToningData } from './clear-toning';
import { potenzaData } from './potenza';
import { picoWayData } from './pico-way';
import { drtData } from './drt';
import { ldmData } from './ldm';
import { revliteSiData } from './revlite-si';
import { ProgramWithLanguage } from '@/types/program';
import { Locale, LOCALES } from '@/i18n/languages';

// 프로그램 데이터 맵핑
const programMap: Record<string, ProgramWithLanguage> = {
  'rejuran': rejuranData,
  'skinbotox': skinBotoxData,
  'thermage': thermageData,
  'agnes': agnesData,
  'eye-ulthera': eyeUltheraData,
  'ulthera': ultheraData,
  'juve-look': juveLookData,
  'gmax-pro': gmaxProData,
  'gv-laser': gvLaserData,
  'clear-toning': clearToningData,
  'potenza': potenzaData,
  'pico-way': picoWayData,
  'drt': drtData,
  'ldm': ldmData,
  'revlite-si': revliteSiData,
};

/**
 * 프로그램 ID로 프로그램 데이터를 가져오는 함수
 * @param id 프로그램 ID
 * @returns 프로그램 데이터
 */
export function getProgramById(id: string, language: Locale = LOCALES[0]) {
  // 모든 프로그램 데이터를 순회하면서 ID가 일치하는 프로그램 찾기
  for (const key in programMap) {
    const program = programMap[key];
    const programData = program.get(language);
    if (!programData) continue;
    if (programData.id === id) {
      return programData;
    }
  }
  return undefined;
}

export function getProgramList() {
  return Object.keys(programMap);
}