import React, { useMemo, useState } from 'react'

export type Option = { value: number; label?: string; selected?: boolean }
export type MultiSelectProps = {
  label: string
  options: number[]
  selected: number[]
  onToggle: (value: number)=>void
  onClear: ()=>void
  maxHeight?: number
}
export const MultiSelect: React.FC<MultiSelectProps> = ({ label, options, selected, onToggle, onClear, maxHeight=280 }) => {
  const [open, setOpen] = useState(false)
  const [q, setQ] = useState('')
  const filtered = useMemo(()=> options.filter(v => String(v).includes(q)), [options, q])
  return (
    <div style={{ position:'relative', minWidth:220 }}>
      <button onClick={()=>setOpen(o=>!o)} style={{ width:'100%', textAlign:'left', padding:'8px 10px', border:'1px solid #e5e7eb', borderRadius:8, background:'#fff' }}>
        <strong>{label}</strong>{selected.length?`: ${selected.join(', ')}`:''}
        <span style={{ float:'right' }}>▾</span>
      </button>
      {open && (
        <div role="listbox" style={{ position:'absolute', zIndex:10, background:'#fff', border:'1px solid #e5e7eb', borderRadius:8, marginTop:6, width:'100%', boxShadow:'0 8px 24px rgba(0,0,0,.08)' }}>
          <div style={{ display:'flex', gap:6, alignItems:'center', padding:8 }}>
            <input placeholder="Type to search" value={q} onChange={e=>setQ(e.target.value)} style={{ flex:1, padding:6, border:'1px solid #e5e7eb', borderRadius:6 }}/>
            <button onClick={onClear} style={{ padding:'6px 8px', border:'1px solid #e5e7eb', borderRadius:6, background:'#fafafa' }}>Clear</button>
          </div>
          <div style={{ maxHeight, overflow:'auto', padding:8 }}>
            {filtered.map(v=>{
              const isSel = selected.includes(v)
              return (
                <label key={v} style={{ display:'flex', justifyContent:'space-between', padding:'6px 4px', cursor:'pointer' }}>
                  <span><input type="checkbox" checked={isSel} onChange={()=>onToggle(v)} /> {v}</span>
                  {isSel && <span style={{ fontSize:12, opacity:.6 }}>✓</span>}
                </label>
              )
            })}
            {filtered.length===0 && <div style={{ padding:8, opacity:.7 }}>No options</div>}
          </div>
        </div>
      )}
    </div>
  )
}
