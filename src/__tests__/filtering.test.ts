import reducer, { setDataset, toggleFilterValue, makeSelectDomainFor, selectFilteredRows } from '@/features/dataSlice'
import { configureStore } from '@reduxjs/toolkit'

const dataset = {
  columns: ['number','mod3','mod4','mod5'],
  rows: [
    { number:34, mod3:1, mod4:2, mod5:4 },
    { number:888, mod3:0, mod4:0, mod5:3 },
    { number:446, mod3:2, mod4:2, mod5:1 },
    { number:6, mod3:0, mod4:2, mod5:1 },
    { number:23, mod3:2, mod4:3, mod5:3 },
    { number:5664, mod3:0, mod4:0, mod5:4 },
  ]
}

function makeStore(){
  return configureStore({ reducer: { data: reducer } })
}

test('domain for a column uses other filters', () => {
  const store = makeStore()
  store.dispatch(setDataset(dataset as any))
  // select mod3 = 2
  store.dispatch(toggleFilterValue({ column:'mod3', value:2 }))
  const selDomainMod5 = makeSelectDomainFor('mod5')(store.getState() as any)
  expect(selDomainMod5.sort()).toEqual([1,3]) // only rows with mod3=2 have mod5 1 or 3
})

test('filtered rows respect active filters', () => {
  const store = makeStore()
  store.dispatch(setDataset(dataset as any))
  store.dispatch(toggleFilterValue({ column:'mod3', value:2 }))
  const filtered = selectFilteredRows(store.getState() as any)
  expect(filtered.map(r=>r.number).sort()).toEqual([23,446])
})
