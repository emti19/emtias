// Loads every markdown file in src/content/writing.
// The file name becomes the address: quantum.md -> /writing/quantum
const files = import.meta.glob('../content/writing/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
})

function parse(path, raw) {
  const [, head, body] = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/)
  const meta = Object.fromEntries(
    head.split(/\r?\n/).map((line) => {
      const i = line.indexOf(':')
      return [line.slice(0, i).trim(), line.slice(i + 1).trim()]
    }),
  )
  return { ...meta, body, slug: path.split('/').pop().replace('.md', '') }
}

export const articles = Object.entries(files)
  .map(([path, raw]) => parse(path, raw))
  .sort((a, b) => b.date.localeCompare(a.date))

export const formatDate = (iso) =>
  new Date(iso + 'T12:00:00').toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
