import { rejuranData } from './rejuran';
import { skinBotoxData } from './skinbotox';
import { thermageData } from './thermage';
import { agnesData } from './agnes';
import { eyeRejuranData } from './eye-rejuran';
import { eyeUltheraData } from './eye-ulthera';
import { ultheraData } from './ulthera';
import { juveLookData } from './juve-look';
import { gmaxProData } from './gmax-pro';
import { gvLaserData } from './gv-laser';
import { clearToningData } from './clear-toning';
import { potenzaData } from './potenza';
import { picoWayData } from './pico-way';
import { drtData } from './drt';
import { gvGenesisData } from './gv-genesis';
import { ldmData } from './ldm';
import { revliteSiData } from './revlite-si';
import { Program, ProgramSection } from '../../types/program';

// 프로그램 데이터 맵핑
const programMap: Record<string, Program> = {
  rejuran: rejuranData as Program,
  skinbotox: skinBotoxData as Program,
  thermage: thermageData as Program,
  agnes: agnesData as Program,
  'eye-rejuran': eyeRejuranData as Program,
  'eye-ulthera': eyeUltheraData as Program,
  ulthera: ultheraData as Program,
  'juve-look': juveLookData as Program,
  'gmax-pro': gmaxProData as Program,
  'gv-laser': gvLaserData as Program,
  'clear-toning': clearToningData as Program,
  'potenza': potenzaData as Program,
  'pico-way': picoWayData as Program,
  'drt': drtData as Program,
  'gv-genesis': gvGenesisData as Program,
  'ldm': ldmData as Program,
  'revlite-si': revliteSiData as Program,
};

/**
 * 프로그램 ID로 프로그램 데이터를 가져오는 함수
 * @param id 프로그램 ID
 * @returns 프로그램 데이터
 */
export function getProgramById(id: string): Program | undefined {
  // 모든 프로그램 데이터를 순회하면서 ID가 일치하는 프로그램 찾기
  for (const key in programMap) {
    const program = programMap[key];
    if (program.id === id) {
      return program;
    }
  }
  return undefined;
}

/**
 * 모든 프로그램 데이터를 가져오는 함수
 * @returns 모든 프로그램 데이터 배열
 */
export function getAllPrograms(): Program[] {
  return Object.values(programMap);
}

/**
 * 특정 타입의 프로그램 섹션을 가져오는 함수
 * @param program 프로그램 데이터
 * @param type 섹션 타입
 * @returns 해당 타입의 섹션 배열
 */
export function getSectionsByType<T extends ProgramSection>(program: Program, type: T['type']): T[] {
  if (!program.sections) return [];
  return program.sections.filter(section => section.type === type) as T[];
}

/**
 * 프로그램에서 특정 타입의 첫 번째 섹션을 가져오는 함수
 * @param program 프로그램 데이터
 * @param type 섹션 타입
 * @returns 해당 타입의 첫 번째 섹션
 */
export function getFirstSectionByType<T extends ProgramSection>(program: Program, type: T['type']): T | undefined {
  if (!program.sections) return undefined;
  return program.sections.find(section => section.type === type) as T | undefined;
}
