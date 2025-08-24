// // src/store/dataSlice.ts
// import { createSlice, PayloadAction } from "@reduxjs/toolkit";

// export interface DataRow {
//   [key: string]: string | number | null; // generic type for CSV rows
// }

// export interface Filters {
//   [key: string]: Set<string>; // column -> selected values
// }

// export interface DataState {
//   rows: DataRow[];
//   bookmarks: Set<number>;
//   filters: Filters;
//   page: number;
//   pageSize: number;
// }

// const initialState: DataState = {
//   rows: [],
//   bookmarks: new Set(),
//   filters: {},
//   page: 1,
//   pageSize: 10,
// };

// const dataSlice = createSlice({
//   name: "data",
//   initialState,
//   reducers: {
//     setRows(state, action: PayloadAction<DataRow[]>) {
//       state.rows = action.payload;
//     },
//     toggleBookmark(state, action: PayloadAction<number>) {
//       const id = action.payload;
//       if (state.bookmarks.has(id)) {
//         state.bookmarks.delete(id);
//       } else {
//         state.bookmarks.add(id);
//       }
//       // ✅ Important: force new Set for immutability in Redux
//       state.bookmarks = new Set(state.bookmarks);
//     },
//     clearBookmarks(state) {
//       state.bookmarks = new Set();
//     },
//     setFilter(
//       state,
//       action: PayloadAction<{ column: string; value: string }>
//     ) {
//       const { column, value } = action.payload;
//       if (!state.filters[column]) {
//         state.filters[column] = new Set();
//       }
//       if (state.filters[column].has(value)) {
//         state.filters[column].delete(value);
//       } else {
//         state.filters[column].add(value);
//       }
//       // ✅ Important: force new Set for immutability
//       state.filters[column] = new Set(state.filters[column]);
//     },
//     clearFilter(state, action: PayloadAction<string>) {
//       delete state.filters[action.payload];
//     },
//     clearAllFilters(state) {
//       state.filters = {};
//     },
//     setPage(state, action: PayloadAction<number>) {
//       state.page = action.payload;
//     },
//     setPageSize(state, action: PayloadAction<number>) {
//       state.pageSize = action.payload;
//     },
//   },
// });

// export const {
//   setRows,
//   toggleBookmark,
//   clearBookmarks,
//   setFilter,
//   clearFilter,
//   clearAllFilters,
//   setPage,
//   setPageSize,
// } = dataSlice.actions;

// export default dataSlice.reducer;

import { createSlice, PayloadAction, createSelector } from '@reduxjs/toolkit'
import type { RootState } from '../store/store'
export type Row = Record<string, number>
export type Dataset = { columns: string[]; rows: Row[] }
export type Filters = Record<string, Set<number>>

const initialState = {
  dataset: { columns: [], rows: [] } as Dataset,
  filters: {} as Filters,
  page: 1
}

// function toSetArray(set?: Set<number>): number[] {
//   return set ? Array.from(set) : []
// }

const dataSlice = createSlice({
  name: 'data',
  initialState,
  reducers: {
    setDataset(state, action: PayloadAction<Dataset>) {
      state.dataset = action.payload
      state.filters = {}
      state.page = 1
    },
    toggleFilterValue(state, action: PayloadAction<{ column: string; value: number }>) {
      const { column, value } = action.payload
      if (!state.filters[column]) state.filters[column] = new Set<number>()
      const set = state.filters[column]!
    if (set.has(value)) {
  set.delete(value);
} else {
  set.add(value);
}

      state.page = 1
    },
    clearFilter(state, action: PayloadAction<string>) {
      delete state.filters[action.payload]
      state.page = 1
    },
    setPage(state, action: PayloadAction<number>) { state.page = action.payload }
  }
})

export const { setDataset, toggleFilterValue, clearFilter, setPage } = dataSlice.actions
export default dataSlice.reducer

// ----- Selectors -----
export const selectDataset = (s: RootState) => s.data.dataset
export const selectFilters = (s: RootState) => s.data.filters
export const selectColumns = (s: RootState) => s.data.dataset.columns
export const selectPage = (s: RootState) => s.data.page

// rows filtered by all active filters
export const selectFilteredRows = createSelector([selectDataset, selectFilters], (ds, filters) => {
  const active = Object.entries(filters).filter(([_, set]) => set && (set as Set<number>).size>0) as [string, Set<number>][]
  if (active.length === 0) return ds.rows
  return ds.rows.filter(r => active.every(([col, set]) => set.has(r[col])))
})

// for each column X, compute domain after applying all other filters
export const makeSelectDomainFor = (column: string) => createSelector([selectDataset, selectFilters], (ds, filters) => {
  const others = Object.entries(filters).filter(([c, set]) => c !== column && set && (set as Set<number>).size>0) as [string, Set<number>][]
  const filtered = others.length ? ds.rows.filter(r => others.every(([c,set]) => set.has(r[c]))) : ds.rows
  const uniq = new Set<number>()
  for (const r of filtered) uniq.add(r[column])
  return Array.from(uniq).sort((a,b)=>a-b)
})

export const selectSelectedValues = (column: string) => createSelector([selectFilters], (filters)=>{
  const set = filters[column]
  return set ? Array.from(set).sort((a,b)=>a-b): []
})
