import React from 'react'

export type DataTableProps = {
  columns: string[]
  rows: Record<string, number>[]
  page: number
  onPage: (p: number)=>void
}
const PAGE_SIZE = 100

export const DataTable: React.FC<DataTableProps> = ({ columns, rows, page, onPage }) => {
  const start = (page-1) * PAGE_SIZE
  const pageRows = rows.slice(start, start + PAGE_SIZE)
  const totalPages = Math.max(1, Math.ceil(rows.length / PAGE_SIZE))

  return (
    <div>
      <div style={{ height: 20*28, overflowY:'auto', border:'1px solid #eee', borderRadius:8 }}>
        <table style={{ width:'100%', borderCollapse:'collapse' }}>
          <thead>
            <tr>
              {columns.map(c => <th key={c} style={{ position:'sticky', top:0, background:'#fafafa', textAlign:'left', padding:'6px 8px', borderBottom:'1px solid #eee' }}>{c}</th>)}
            </tr>
          </thead>
          <tbody>
            {pageRows.map((r,i)=>(
              <tr key={start+i}>
                {columns.map(c => <td key={c} style={{ padding:'6px 8px', borderBottom:'1px solid #f3f4f6' }}>{r[c]}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginTop:8 }}>
        <small>{start+1}-{Math.min(start+PAGE_SIZE, rows.length)} / {rows.length}</small>
        <div style={{display:'flex', gap:6}}>
          <button disabled={page<=1} onClick={()=>onPage(page-1)}>Prev</button>
          <span>Page {page} / {totalPages}</span>
          <button disabled={page>=totalPages} onClick={()=>onPage(page+1)}>Next</button>
        </div>
      </div>
    </div>
  )
}


export default DataTable;