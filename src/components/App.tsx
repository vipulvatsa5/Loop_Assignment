import React, { useEffect, useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { DataTable } from './DataTable'
import { ErrorBoundary } from './ErrorBoundary'
import { MultiSelect } from './MultiSelect'
import { loadCSV } from '../utils/csv'
import {
  clearFilter,
  makeSelectDomainFor,
  selectColumns,
  selectFilteredRows,
  selectPage,
  selectSelectedValues,
  setDataset,
  setPage,
  toggleFilterValue
} from '../features/dataSlice'

const defaultCSV = '/dataset_small (1).csv'

const App: React.FC = () => {
  const dispatch = useDispatch()
  const columns = useSelector(selectColumns)
  const rows = useSelector(selectFilteredRows)
  const page = useSelector(selectPage)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    async function init() {
      try {
        const url = defaultCSV
        const ds = await loadCSV(url)
        dispatch(setDataset(ds))
      } finally {
        setLoaded(true)
      }
    }
    void init()
  }, [dispatch])

  if (!loaded) return <div style={{ padding: 16 }}>Loading dataset…</div>
  if (columns.length === 0) return <div style={{ padding: 16 }}>No data</div>

  return (
    <div style={{ padding: 16, display: 'grid', gap: 16 }}>
      <h1 style={{ margin: 0 }}>Dummy BI Cross-Filter Dashboard</h1>

      {/* Filter Controls */}
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
        {columns.map((col) => (
          <ErrorBoundary
            key={col}
            fallback={<div style={{ color: 'crimson' }}>Filter crashed</div>}
          >
            <FilterControl column={col} />
          </ErrorBoundary>
        ))}
      </div>

      <ErrorBoundary fallback={<div style={{ color: 'crimson' }}>Table crashed</div>}>
        <DataTable
          columns={columns}
          rows={rows}
          page={page}
          onPage={(p) => dispatch(setPage(p))}
        />
      </ErrorBoundary>
    </div>
  )
}

const FilterControl: React.FC<{ column: string }> = ({ column }) => {
  const dispatch = useDispatch()
  const domain = useSelector(
    useMemo(() => makeSelectDomainFor(column), [column])
  )
  const selected = useSelector(
    useMemo(() => selectSelectedValues(column), [column])
  )

  return (
    <MultiSelect
      label={column + (selected.length ? ` (${selected.length})` : '')}
      options={domain}
      selected={selected}
      onToggle={(v) => dispatch(toggleFilterValue({ column, value: v }))}
      onClear={() => dispatch(clearFilter(column))}
    />
  )
}

export default App
