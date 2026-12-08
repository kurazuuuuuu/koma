<script setup lang="ts">
// 時刻。閲覧者のタイムゾーンでオフセット付きに出し、datetime に元の UTC を残す。相対時刻は使わない（docs/design-system.md の「時刻」）。
import { computed } from 'vue'
import { formatTime, viewerOffsetMinutes } from '../format'

const props = defineProps<{ at: string }>()
const formatted = computed(() => formatTime(props.at, viewerOffsetMinutes(props.at)))
</script>

<template>
  <time
    v-if="formatted.kind === 'ok'"
    class="time"
    :datetime="at"
    :title="at"
  >{{ formatted.text }}</time>
  <span
    v-else
    class="time invalid"
  >invalid time: {{ formatted.raw }}</span>
</template>

<style scoped>
.time {
  font-family: var(--font-mono);
  font-variant-numeric: tabular-nums;
}
.invalid {
  color: var(--color-danger-fg);
}
</style>
