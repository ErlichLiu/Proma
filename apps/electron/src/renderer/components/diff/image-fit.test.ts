import { describe, expect, test } from 'bun:test'
import { computeImageFitScale } from './image-fit'

describe('computeImageFitScale', () => {
  test('图片尺寸无效时返回 null', () => {
    expect(computeImageFitScale(0, 100, 500, 500)).toBeNull()
    expect(computeImageFitScale(100, 0, 500, 500)).toBeNull()
    expect(computeImageFitScale(100, 100, 0, 500)).toBeNull()
    expect(computeImageFitScale(100, 100, 500, 0)).toBeNull()
  })

  test('容器小于图片时按较紧的一边等比缩放', () => {
    // 宽受限
    expect(computeImageFitScale(4000, 3000, 428, 354)).toBe(0.107)
    // 高受限
    expect(computeImageFitScale(1000, 4000, 1000, 500)).toBe(0.125)
  })

  test('小图不放大，最大 100%', () => {
    expect(computeImageFitScale(300, 200, 1000, 1000)).toBe(1)
    expect(computeImageFitScale(1000, 1000, 1000, 1000)).toBe(1)
  })

  test('缩放后的尺寸不会超过容器，也不会因浮点误差溢出', () => {
    const cases: Array<[number, number, number, number]> = [
      [4000, 3000, 428, 354],
      [3000, 4000, 428, 354],
      [1200, 1200, 428, 354],
      [3840, 2160, 333, 777],
    ]
    for (const [nw, nh, aw, ah] of cases) {
      const scale = computeImageFitScale(nw, nh, aw, ah)
      expect(scale).not.toBeNull()
      expect(nw * scale!).toBeLessThanOrEqual(aw)
      expect(nh * scale!).toBeLessThanOrEqual(ah)
    }
  })
})
