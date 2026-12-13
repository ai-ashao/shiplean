import { describe, expect, it } from 'vitest'
import { countText } from '@/lib/text-count'

describe('text counter', () => {
  it('counts code points with and without whitespace, then whitespace-separated words', () => {
    expect(countText('')).toEqual([0, 0, 0])
    expect(countText('  \t\n')).toEqual([4, 0, 0])
    expect(countText('Hi there!')).toEqual([9, 8, 2])
    expect(countText('你好 世界！')).toEqual([6, 5, 2])
    expect(countText('a-b  \n😀')).toEqual([7, 4, 2])
    expect(countText('👍🏽')).toEqual([2, 2, 1])
  })
})
