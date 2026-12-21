import { posts } from './src/siteContent.js'

const origin = 'https://stopsicklecelldisease.org'
const feedPath = '/rss.xml'
const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' }
const xml = (value) => String(value).replace(/[&<>"']/g, (char) => entities[char])

export function buildBlogFeed(articles = posts) {
  const entries = [...articles].sort((a, b) => b.date.localeCompare(a.date))
  const items = entries.map(({ slug, title, summary, date }) => {
    // Preserve the URL of the item Zapier has already seen to avoid a repost.
    const hasLegacyUrl = slug === 'nigeria-sickle-cell-blood-care'
    const link = xml(origin + '/blog/' + encodeURIComponent(slug) + (hasLegacyUrl ? '' : '/'))
    const pubDate = new Date(date).toUTCString()
    return [
      '    <item>',
      '      <title>' + xml(title) + '</title>',
      '      <link>' + link + '</link>',
      '      <guid isPermaLink="true">' + link + '</guid>',
      '      <description>' + xml(summary) + '</description>',
      '      <pubDate>' + pubDate + '</pubDate>',
      '    </item>',
    ].join('\n')
  })
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    '  <channel>',
    '    <title>The SCPAF blog</title>',
    '    <link>' + origin + '/blog</link>',
    '    <description>Sickle cell news, practical explainers and progress from SCPAF.</description>',
    '    <language>en</language>',
    '    <atom:link href="' + origin + feedPath + '" rel="self" type="application/rss+xml" />',
    ...items,
    '  </channel>',
    '</rss>',
    '',
  ].join('\n')
}

export function blogFeedPlugin() {
  return {
    name: 'scpaf-blog-rss',
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: feedPath.slice(1), source: buildBlogFeed() })
    },
  }
}
