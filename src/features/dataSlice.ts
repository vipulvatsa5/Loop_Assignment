// src/features/dataSlice.ts
import { createSlice, PayloadAction, createSelector } from '@reduxjs/toolkit'
import type { RootState } from '../store/store'

// ---------------- Types ----------------
export type Row = Record<string, number>
export type Dataset = { columns: string[]; rows: Row[] }
export type Filters = Record<string, Set<number>>

interface DataState {
  dataset: Dataset
  filters: Filters
  page: number
}

// ---------------- Initial State ----------------
const initialState: DataState = {
  dataset: { columns: [], rows: [] },
  filters: {},
  page: 1
}

// ---------------- Slice ----------------
const dataSlice = createSlice({
  name: 'data',
  initialState,
  reducers: {
    setDataset(state, action: PayloadAction<Dataset>) {
      state.dataset = action.payload
      state.filters = {}
      state.page = 1
    },

    toggleFilterValue(
      state,
      action: PayloadAction<{ column: string; value: number }>
    ) {
      const { column, value } = action.payload
      if (!state.filters[column]) state.filters[column] = new Set<number>()
      const set = state.filters[column]!
      if (set.has(value)) set.delete(value)
      else set.add(value)
      state.page = 1
    },

    clearFilter(state, action: PayloadAction<string>) {
      delete state.filters[action.payload]
      state.page = 1
    },

    setPage(state, action: PayloadAction<number>) {
      state.page = action.payload
    }
  }
})

export const { setDataset, toggleFilterValue, clearFilter, setPage } =
  dataSlice.actions
export default dataSlice.reducer

// ---------------- Selectors ----------------
export const selectDataset = (state: RootState) => state.data.dataset
export const selectFilters = (state: RootState) => state.data.filters
export const selectColumns = (state: RootState) => state.data.dataset.columns
export const selectPage = (state: RootState) => state.data.page

// rows filtered by all active filters
export const selectFilteredRows = createSelector(
  [selectDataset, selectFilters],
  (ds, filters) => {
    const active = Object.entries(filters).filter(
      ([_, set]) => set && set.size > 0
    ) as [string, Set<number>][]

    if (active.length === 0) return ds.rows

    return ds.rows.filter((r) =>
      active.every(([col, set]) => r[col] !== undefined && set.has(r[col]))
    )
  }
)

// for each column, compute domain after applying all other filters
export const makeSelectDomainFor = (column: string) =>
  createSelector([selectDataset, selectFilters], (ds, filters) => {
    const others = Object.entries(filters).filter(
      ([c, set]) => c !== column && set && set.size > 0
    ) as [string, Set<number>][]

    const filtered =
      others.length > 0
        ? ds.rows.filter((r) =>
            others.every(([c, set]) => r[c] !== undefined && set.has(r[c]))
          )
        : ds.rows

    const uniq = new Set<number>()
    filtered.forEach((r) => {
      if (r[column] !== undefined) uniq.add(r[column])
    })

    return Array.from(uniq).sort((a, b) => a - b)
  })

// selected values for a given column
export const selectSelectedValues = (column: string) =>
  createSelector([selectFilters], (filters) => {
    const set = filters[column]
    return set ? Array.from(set).sort((a, b) => a - b) : []
  })
