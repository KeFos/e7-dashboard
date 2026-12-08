import { describe, expect, test } from 'vitest'
import { capitalize } from './string'

describe('capitalize', () => {
  test('convert "hello world" into "Hello World"', () => {
    expect(capitalize('hello world')).toBe('Hello World')
  })

  test('convert "hello world" into "Hello world"', () => {
    expect(capitalize('hello world', true)).toBe('Hello world')
  })
})
