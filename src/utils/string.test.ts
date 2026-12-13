import { describe, expect, it } from 'vitest'
import { capitalize, parseMarkedText } from './string'

describe('capitalize', () => {
  it('converts "hello world" into "Hello World"', () => {
    expect(capitalize('hello world')).toBe('Hello World')
  })

  it('converts "hello world" into "Hello world"', () => {
    expect(capitalize('hello world', true)).toBe('Hello world')
  })

  it('returns "" when paramater not added', () => {
    expect(capitalize()).toBe('')
    expect(capitalize(undefined, true)).toBe('')
  })
})

describe('parseMarkedText', () => {
  it('converts "--Mocked Text--" into "Mocked Text" with negative type', () => {
    expect(parseMarkedText('--Mocked Text--')).toStrictEqual([
      { text: 'Mocked Text', type: 'negative' }
    ])
  })
  it('converts "**Mocked Text**" into "Mocked Text" with core type', () => {
    expect(parseMarkedText('**Mocked Text**')).toStrictEqual([
      { text: 'Mocked Text', type: 'core' }
    ])
  })
  it('converts "++Mocked Text++" into "Mocked Text" with positive type', () => {
    expect(parseMarkedText('++Mocked Text++')).toStrictEqual([
      { text: 'Mocked Text', type: 'positive' }
    ])
  })
  it('converts "++Mocked Text--**" into "++Mocked Text--**" with neutral type', () => {
    expect(parseMarkedText('++Mocked Text--**')).toStrictEqual([
      { text: '++Mocked Text--**', type: 'neutral' }
    ])
  })
})
