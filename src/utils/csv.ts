export async function loadCSV(
  url: string
): Promise<{ columns: string[]; rows: Record<string, number>[] }> {
  const text = await fetch(url).then((r) => r.text())
  const lines = text.trim().split(/\r?\n/)

  if (!lines[0]) {
    return { columns: [], rows: [] }
  }

  const headers = lines[0].split(',').map((h) => h.trim())

  const rows = lines.slice(1).map((line) => {
    const parts = line.split(',')
    const rec: Record<string, number> = {}
    headers.forEach((h, i) => {
      const value = parts[i]
      rec[h] = value !== undefined ? Number(value) : 0 // default to 0 if missing
    })
    return rec
  })

  return { columns: headers, rows }
}
