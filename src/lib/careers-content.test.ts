import { describe, it, expect } from 'vitest'
import { normaliseRichContent } from './careers-content'

describe('normaliseRichContent', () => {
  it('turns the admin editor list HTML into items', () => {
    const blocks = [{ type: 'list', content: '<li>Research <b>customers</b></li>\n<li>Run outreach &amp; calls</li>' }]
    expect(normaliseRichContent(blocks)).toEqual([
      { type: 'list', items: ['Research customers', 'Run outreach & calls'] },
    ])
  })

  it('strips inline markup and decodes entities, without eating typed "<"', () => {
    const blocks = [
      { type: 'paragraph', content: 'See <a href="https://x.test">our site</a><br>today &lt;3' },
      { type: 'heading', content: '<b>What you do</b>' },
      { type: 'paragraph', content: 'Teams of <5 people' },
    ]
    expect(normaliseRichContent(blocks)).toEqual([
      { type: 'paragraph', content: 'See our site today <3' },
      { type: 'heading', content: 'What you do' },
      { type: 'paragraph', content: 'Teams of <5 people' },
    ])
  })

  it('drops blank lines left by the editor and keeps the {blocks} shape', () => {
    expect(normaliseRichContent({ blocks: [{ type: 'paragraph', content: '<br>' }, { type: 'paragraph', content: 'Hi' }] })).toEqual({
      blocks: [{ type: 'paragraph', content: 'Hi' }],
    })
  })

  it('leaves other shapes alone', () => {
    expect(normaliseRichContent(null)).toBeNull()
    expect(normaliseRichContent('plain')).toBe('plain')
    const items = [{ type: 'list', items: ['a'] }]
    expect(normaliseRichContent(items)).toEqual(items)
  })
})
