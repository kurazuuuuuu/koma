import { describe, expect, test } from 'vitest'
import { formatTime } from './format'

describe('formatTime', () => {
  test('UTC を閲覧者のオフセットで出し、オフセットを書く', () => {
    expect(formatTime('2026-12-08T08:36:38Z', 540)).toEqual({ kind: 'ok', text: '2026-12-08 17:36:38 +09:00' })
  })

  test('日付をまたぐ', () => {
    expect(formatTime('2026-12-08T20:00:00Z', 540)).toEqual({ kind: 'ok', text: '2026-12-09 05:00:00 +09:00' })
  })

  test('負のオフセットと分単位のオフセット', () => {
    expect(formatTime('2026-12-08T08:00:00Z', -150)).toEqual({ kind: 'ok', text: '2026-12-08 05:30:00 -02:30' })
  })

  test('UTC でない時刻は推測せず invalid にする', () => {
    expect(formatTime('2026-12-08T17:36:38+09:00', 540)).toEqual({ kind: 'invalid', raw: '2026-12-08T17:36:38+09:00' })
    expect(formatTime('昨日', 540)).toEqual({ kind: 'invalid', raw: '昨日' })
  })
})
