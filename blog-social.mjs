import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { join, resolve } from 'node:path'
import { posts } from './src/siteContent.js'

const origin = 'https://stopsicklecelldisease.org'
const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }
const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => entities[char])

export function renderArticleHead(shell, post) {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(post.slug)) {
    throw new Error('Invalid blog article slug: ' + post.slug)
  }
  const url = origin + '/blog/' + post.slug + '/'
  const metadata = {
    description: post.summary,
    'og:type': 'article',
    'og:url': url,
    'og:title': post.title,
    'og:description': post.summary,
    'twitter:url': url,
    'twitter:title': post.title,
    'twitter:description': post.summary,
  }
  let page = shell.replace(/<title>[^<]*<\/title>/, () => '<title>' + escapeHtml(post.title) + ' | SCPAF</title>')
  for (const [key, value] of Object.entries(metadata)) {
    const name = key.startsWith('og:') ? 'property' : 'name'
    const tag = new RegExp('<meta ' + name + '="' + key + '" content="[^"]*"\\s*/?>')
    if (!tag.test(page)) throw new Error('Missing HTML metadata entry: ' + key)
    page = page.replace(tag, () => '<meta ' + name + '="' + key + '" content="' + escapeHtml(value) + '" />')
  }
  return page.replace('</head>', () => '  <link rel="canonical" href="' + escapeHtml(url) + '" />\n  </head>')
}

export function blogSocialPlugin() {
  return {
    name: 'scpaf-blog-social-metadata',
    async writeBundle(output) {
      if (!output.dir) throw new Error('The blog build needs an output directory')
      const outDir = resolve(output.dir)
      const shell = await readFile(join(outDir, 'index.html'), 'utf8')
      await Promise.all(posts.map(async (post) => {
        const page = renderArticleHead(shell, post)
        const directory = join(outDir, 'blog', post.slug)
        await mkdir(directory, { recursive: true })
        await Promise.all([
          writeFile(join(directory, 'index.html'), page),
          writeFile(join(outDir, 'blog', post.slug + '.html'), page),
        ])
      }))
    },
  }
}
