import { mount } from '@vue/test-utils'
import { describe, expect, test } from 'vitest'
import BlockedOn from './BlockedOn.vue'
import GateItem from './GateItem.vue'
import StopAll from './StopAll.vue'
import TimeText from './TimeText.vue'

describe('TimeText', () => {
  test('datetime に元の UTC を残す', () => {
    const wrapper = mount(TimeText, { props: { at: '2026-12-08T08:36:38Z' } })
    expect(wrapper.find('time').attributes('datetime')).toBe('2026-12-08T08:36:38Z')
  })

  test('読めない時刻は推測せずそう書く', () => {
    const wrapper = mount(TimeText, { props: { at: '3 分前' } })
    expect(wrapper.find('time').exists()).toBe(false)
    expect(wrapper.text()).toBe('invalid time: 3 分前')
  })
})

describe('BlockedOn', () => {
  test('理由を HTML にせず文字で出す', () => {
    const reason = '<b>lease</b> survival-1 を build-42 が保持'
    const wrapper = mount(BlockedOn, { props: { reason } })
    expect(wrapper.find('b').exists()).toBe(false)
    expect(wrapper.text()).toContain(reason)
  })
})

describe('StopAll', () => {
  test('確認を挟まず 1 回の押下で stop を出す', async () => {
    const wrapper = mount(StopAll, { props: { command: 'koma stop --all', stopped: false } })
    await wrapper.find('button').trigger('click')
    expect(wrapper.emitted('stop')).toHaveLength(1)
  })

  test('停止中は押せない', () => {
    const wrapper = mount(StopAll, { props: { command: 'koma stop --all', stopped: true } })
    expect(wrapper.find('button').attributes('disabled')).toBeDefined()
  })
})

describe('GateItem', () => {
  const props = {
    title: 't',
    reasons: ['new-endpoint' as const],
    requestedBy: 'joseki plugin-update',
    requestedAt: '2026-12-08T08:00:00Z',
    rev: 'r42',
    plan: ['a'],
    blastRadius: ['b'],
    reversibility: 'restart' as const,
    rollback: { kind: 'steps' as const, steps: ['前の版に戻す'] },
    applyCommand: 'koma apply --expect-rev r42',
    rejectCommand: 'koma reject --expect-rev r42',
  }

  test('ゲートに来た理由を値と説明の両方で出す', () => {
    const text = mount(GateItem, { props }).text()
    expect(text).toContain('new-endpoint')
    expect(text).toContain('新しい通信先')
  })

  test('承認と拒否は表示中の rev を付けて出す', async () => {
    const wrapper = mount(GateItem, { props })
    const [approve, reject] = wrapper.findAll('button.approve, button.reject')
    await approve?.trigger('click')
    await reject?.trigger('click')
    expect(wrapper.emitted('approve')).toEqual([['r42']])
    expect(wrapper.emitted('reject')).toEqual([['r42']])
  })

  test('一括の操作を持たない', () => {
    expect(mount(GateItem, { props }).text()).not.toMatch(/すべて|一括/)
  })
})
