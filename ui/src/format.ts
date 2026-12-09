// 時刻の表示（docs/design-system.md の「時刻」）。データは ISO-8601 UTC、表示は閲覧者のタイムゾーンでオフセットを付ける。

export type FormattedTime = { kind: 'ok'; text: string } | { kind: 'invalid'; raw: string }

const ISO_UTC = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d+)?Z$/

function pad(n: number): string {
  return String(n).padStart(2, '0')
}

// offsetMinutes は UTC からの進み（JST は 540）。Date#getTimezoneOffset とは符号が逆。
export function formatTime(iso: string, offsetMinutes: number): FormattedTime {
  if (!ISO_UTC.test(iso)) return { kind: 'invalid', raw: iso }
  const ms = Date.parse(iso)
  if (Number.isNaN(ms)) return { kind: 'invalid', raw: iso }
  const d = new Date(ms + offsetMinutes * 60_000)
  const sign = offsetMinutes < 0 ? '-' : '+'
  const abs = Math.abs(offsetMinutes)
  const date = `${String(d.getUTCFullYear())}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`
  const time = `${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}:${pad(d.getUTCSeconds())}`
  return { kind: 'ok', text: `${date} ${time} ${sign}${pad(Math.floor(abs / 60))}:${pad(abs % 60)}` }
}

export function viewerOffsetMinutes(iso: string): number {
  return -new Date(Date.parse(iso)).getTimezoneOffset()
}
