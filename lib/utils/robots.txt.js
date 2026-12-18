import fs from 'fs'
import BLOG from '@/blog.config'
import { siteConfig } from '@/lib/config'
import { normalizeSitemapBaseUrl } from '@/lib/sitemap-utils'

export function generateRobotsTxt(props) {
  const LINK = normalizeSitemapBaseUrl(
    siteConfig('LINK', BLOG.LINK, props?.NOTION_CONFIG)
  )
  const content = `User-agent: *
Allow: /

Sitemap: ${LINK}/sitemap.xml
`
  try {
    fs.mkdirSync('./public', { recursive: true })
    fs.writeFileSync('./public/robots.txt', content.trim() + '\\n')
  } catch (error) {
    // Vercel 等只读运行环境可能无法写入；构建阶段仍会生成 robots.txt。
  }
}
