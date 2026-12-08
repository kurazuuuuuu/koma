<script setup lang="ts">
// 全体をすぐ止める（docs/design.md の「自律の規則」6）。全画面のヘッダーに置き、確認を挟まない。
import CliEquivalent from './CliEquivalent.vue'

defineProps<{ command: string; stopped: boolean }>()
defineEmits<{ stop: [] }>()
</script>

<template>
  <div class="stop-all">
    <button
      type="button"
      :disabled="stopped"
      @click="$emit('stop')"
    >
      {{ stopped ? '停止中' : '全体を止める' }}
    </button>
    <CliEquivalent :command="command" />
  </div>
</template>

<style scoped>
.stop-all {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-2);
}
button {
  font: inherit;
  font-weight: 700;
  color: var(--color-danger-fg);
  background: var(--color-danger-bg);
  border: 2px solid currentColor;
  border-radius: var(--radius);
  padding: var(--space-1) var(--space-3);
  cursor: pointer;
}
button:disabled {
  color: var(--color-neutral-fg);
  background: var(--color-neutral-bg);
  cursor: default;
}
</style>
