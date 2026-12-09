<script setup lang="ts">
// 詰まりの理由。推測させないため、blocked_on の値をそのまま文字で出す（docs/design.md の「盤」）。
import StatusLabel from './StatusLabel.vue'

defineProps<{ reason: string }>()
</script>

<template>
  <p class="blocked-on">
    <StatusLabel tone="warn">
      <code>blocked_on</code>
    </StatusLabel>
    <span class="reason">{{ reason }}</span>
  </p>
</template>

<style scoped>
.blocked-on {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: var(--space-2);
  margin: 0;
}
.reason {
  overflow-wrap: anywhere;
}
</style>
