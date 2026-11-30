/**
 * The admin vacancy editor stores each block's `content` as an HTML string
 * (a list is a run of <li> elements). The public pages print blocks as text,
 * so turn that HTML into plain text and list items once, where it is fetched.
 */

const ENTITIES: Record<string, string> = { lt: '<', gt: '>', quot: '"', apos: "'", '#39': "'", nbsp: ' ', amp: '&' }

function plainText(html: string): string {
  return html
    .replace(/<\/?(br|div|p|li|ul|ol)\b[^>]*>/gi, ' ')
    .replace(/<\/?[a-z][^<>]*>/gi, '')
    .replace(/&(lt|gt|quot|apos|#39|nbsp|amp);/g, (_, name: string) => ENTITIES[name])
    .replace(/\s+/g, ' ')
    .trim()
}

function normaliseBlock(block: unknown): unknown {
  if (!block || typeof block !== 'object') return block
  const { content, ...rest } = block as Record<string, unknown>
  if (typeof content !== 'string') return block

  if (rest.type === 'list') {
    const items = content.split(/<\/li>/i).map(plainText).filter(Boolean)
    return items.length ? { ...rest, items } : null
  }

  const text = plainText(content)
  return text ? { ...rest, content: text } : null
}

export function normaliseRichContent(content: unknown): unknown {
  if (Array.isArray(content)) return content.map(normaliseBlock).filter(Boolean)
  if (content && typeof content === 'object') {
    const { blocks } = content as { blocks?: unknown }
    if (Array.isArray(blocks)) return { ...content, blocks: normaliseRichContent(blocks) }
  }
  return content
}
