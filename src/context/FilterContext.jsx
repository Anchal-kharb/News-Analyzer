import { createContext, useContext, useMemo, useState } from 'react'
import { NEWS } from '../data/news'
import { NEWSPAPERS, EXAMS, CATEGORIES } from '../data/config'

const FilterContext = createContext(null)

const DEFAULT_STATE = {
  newspapers: [],
  startDate: '',
  endDate: '',
  exam: 'upsc',
  categories: [],
  query: '',
}

export function FilterProvider({ children }) {
  const [filters, setFilters] = useState(DEFAULT_STATE)
  const [results, setResults] = useState(NEWS)
  const [searching, setSearching] = useState(false)

  const update = (patch) => setFilters((f) => ({ ...f, ...patch }))

  const reset = () => setFilters(DEFAULT_STATE)

  const runSearch = () => {
    setSearching(true)
    // Simulate AI generation latency
    setTimeout(() => {
      const filtered = NEWS.filter((n) => {
        if (filters.newspapers.length && !filters.newspapers.includes(n.newspaper)) return false
        if (filters.categories.length && !filters.categories.includes(n.category)) return false
        if (filters.startDate && n.publishedDate < filters.startDate) return false
        if (filters.endDate && n.publishedDate > filters.endDate) return false
        if (filters.query) {
          const q = filters.query.toLowerCase()
          const hay = (
            n.headline +
            ' ' +
            n.summary +
            ' ' +
            n.tags.join(' ')
          ).toLowerCase()
          if (!hay.includes(q)) return false
        }
        return true
      })
      setResults(filtered)
      setSearching(false)
    }, 700)
  }

  const counts = useMemo(
    () => ({
      total: NEWS.length,
      byNewspaper: NEWSPAPERS.map((np) => ({
        ...np,
        count: NEWS.filter((n) => n.newspaper === np.id).length,
      })),
      byCategory: CATEGORIES.map((c) => ({
        ...c,
        count: NEWS.filter((n) => n.category === c.id).length,
      })),
    }),
    [],
  )

  const value = { filters, update, reset, runSearch, searching, results, counts }
  return <FilterContext.Provider value={value}>{children}</FilterContext.Provider>
}

export const useFilters = () => {
  const ctx = useContext(FilterContext)
  if (!ctx) throw new Error('useFilters must be used within FilterProvider')
  return ctx
}
