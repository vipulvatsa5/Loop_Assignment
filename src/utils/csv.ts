export async function loadCSV(url: string): Promise<{ columns: string[]; rows: Record<string, number>[] }> {
  const text = await fetch(url).then(r => r.text())
  const lines = text.trim().split(/\r?\n/)
  const headers = lines[0].split(',').map(h=>h.trim())
  const rows = lines.slice(1).map(line => {
    const parts = line.split(',')
    const rec: Record<string, number> = {}
    headers.forEach((h,i)=> rec[h] = Number(parts[i]))
    return rec
  })
  return { columns: headers, rows }
}
