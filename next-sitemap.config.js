/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: "https://drpureen.com",

  generateRobotsTxt: true,

  changefreq: 'daily',
  priority: 0.7,

  sitemapSize: 5000,

  exclude: [
    '/auth',
    '/admin',
    '/myInfo',
    '/store',
    '/icon.ico',
    '/favicon.ico',
  ],
  pagesDir: 'app',
}
