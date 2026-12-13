const earlyAccessDeadline = new Date('2026-12-29T13:03:51+05:30').getTime()

export function getCountdownTime() {
  const totalSeconds = Math.max(0, Math.floor((earlyAccessDeadline - Date.now()) / 1000))
  const days = Math.floor(totalSeconds / 86400)
  const hours = Math.floor((totalSeconds % 86400) / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60

  return { days, hours, minutes, seconds, expired: totalSeconds === 0 }
}
