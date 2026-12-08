<script setup lang="ts">
// 受信箱の 1 件。判断に要るものを 1 枚に載せ、別画面へ行かせない（docs/design-system.md の「受信箱」）。
// 承認は表示中の rev を付けて送る。裏で状態が進んでいれば本体が --expect-rev で拒否する（docs/design.md の「形式」）。
import PlanReview from './PlanReview.vue'
import CliEquivalent from './CliEquivalent.vue'
import TimeText from './TimeText.vue'
import type { GateReason, Reversibility, Rollback } from '../types'

defineProps<{
  title: string
  reasons: GateReason[]
  requestedBy: string
  requestedAt: string
  rev: string
  plan: string[]
  blastRadius: string[]
  reversibility: Reversibility
  rollback: Rollback
  applyCommand: string
  rejectCommand: string
}>()
defineEmits<{ approve: [rev: string]; reject: [rev: string] }>()

const reasonText: Record<GateReason, string> = {
  irreversible: '戻せない操作',
  'new-permission': '新しい権限',
  'new-endpoint': '新しい通信先',
  'new-dependency': '新しい依存',
  'exec-or-reflection': 'exec・反射',
  'non-release-channel': 'release 以外の配布チャネル',
}
</script>

<template>
  <article class="gate-item">
    <dl class="meta">
      <dt>ゲートに来た理由</dt>
      <dd>
        <ul class="reasons">
          <li
            v-for="r in reasons"
            :key="r"
          >
            <code>{{ r }}</code> {{ reasonText[r] }}
          </li>
        </ul>
      </dd>
      <dt>依頼</dt>
      <dd>{{ requestedBy }} · <TimeText :at="requestedAt" /> · <code>rev {{ rev }}</code></dd>
    </dl>
    <PlanReview
      :title="title"
      :plan="plan"
      :blast-radius="blastRadius"
      :reversibility="reversibility"
      :rollback="rollback"
      :command="applyCommand"
    />
    <div class="actions">
      <button
        type="button"
        class="approve"
        @click="$emit('approve', rev)"
      >
        承認して実行
      </button>
      <button
        type="button"
        class="reject"
        @click="$emit('reject', rev)"
      >
        拒否
      </button>
    </div>
    <CliEquivalent :command="rejectCommand" />
  </article>
</template>

<style scoped>
.gate-item {
  display: grid;
  gap: var(--space-4);
}
.meta {
  display: grid;
  grid-template-columns: max-content 1fr;
  gap: var(--space-1) var(--space-4);
  margin: 0;
}
dt {
  color: var(--color-text-muted);
  font-size: var(--text-sm);
}
dd {
  margin: 0;
}
.reasons {
  margin: 0;
  padding: 0;
  list-style: none;
}
.actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3);
}
button {
  font: inherit;
  border-radius: var(--radius);
  padding: var(--space-2) var(--space-4);
  cursor: pointer;
}
.approve {
  color: var(--color-danger-fg);
  background: var(--color-danger-bg);
  border: 2px solid currentColor;
}
.reject {
  color: var(--color-text);
  background: var(--color-bg);
  border: 1px solid var(--color-border);
}
</style>
