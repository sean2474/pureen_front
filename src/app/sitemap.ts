// src/app/sitemap.ts
import fs from 'fs'
import path from 'path'
import type { MetadataRoute } from 'next'
import { LOCALES, type Locale } from '@/i18n/languages'
import { getProgramList } from '@/data/programs'

const SITE_URL = 'https://drpureen.com'

function getAboutSubpageDirs(locale: Locale): string[] {
  const aboutDir = path.join(process.cwd(), 'src', 'app', locale, 'about')

  if (!fs.existsSync(aboutDir)) {
    return []
  }

  return fs
    .readdirSync(aboutDir, { withFileTypes: true })
    .filter((dirent) => dirent.isDirectory())
    .map((dirent) => dirent.name)
}

/**
 * Next.js App Router에서 제공하는 MetadataRoute.Sitemap 타입
 * - url: 반드시 절대 경로(프로토콜 포함) 
 * - lastModified, changeFrequency, priority는 선택 사항
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const urls: MetadataRoute.Sitemap = []

  urls.push({
    url: `${SITE_URL}/`,
    lastModified: new Date(),
    changeFrequency: 'daily',
    priority: 1.0,
  })

  LOCALES.forEach((locale) => {
    urls.push({
      url: `${SITE_URL}/${locale}`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1.0,
    })

    urls.push({
      url: `${SITE_URL}/${locale}/about`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    })

    // 2-3) /{locale}/about 하위 디렉터리(서브 페이지) 목록을 동적으로 가져오고 URL 생성
    const subDirs = getAboutSubpageDirs(locale)
    subDirs.forEach((sub) => {
      urls.push({
        url: `${SITE_URL}/${locale}/about/${sub}`,
        lastModified: fs.statSync(path.join(process.cwd(), 'src', 'app', locale, 'about', sub, 'page.tsx')).mtime,
        changeFrequency: 'monthly',
        priority: 0.7,
      })
    })
  })

  LOCALES.forEach((locale) => {
    urls.push({
      url: `${SITE_URL}/${locale}/program`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.7,
    })
    getProgramList().forEach((program) => {
      urls.push({
        url: `${SITE_URL}/${locale}/program?sub=${program}`,
        lastModified: new Date(),
        changeFrequency: 'weekly',
        priority: 0.7,
      })
    })
    
    urls.push({
      url: `${SITE_URL}/${locale}/schedule`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    })
  })

  return urls
}
