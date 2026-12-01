import { createContext, useContext, useEffect, useState } from 'react'

const SavedContext = createContext(null)

const STORAGE_KEY = 'newsmind:saved:v1'

export function SavedProvider({ children }) {
  const [saved, setSaved] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      return raw ? JSON.parse(raw) : { articles: [], maps: [], notes: {}, completed: [] }
    } catch {
      return { articles: [], maps: [], notes: {}, completed: [] }
    }
  })

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(saved))
  }, [saved])

  const isSaved = (id) => saved.articles.includes(id)

  const toggleSave = (id) =>
    setSaved((s) => ({
      ...s,
      articles: s.articles.includes(id)
        ? s.articles.filter((a) => a !== id)
        : [...s.articles, id],
    }))

  const mapSaved = (id) => saved.maps.includes(id)
  const toggleMap = (id) =>
    setSaved((s) => ({
      ...s,
      maps: s.maps.includes(id) ? s.maps.filter((m) => m !== id) : [...s.maps, id],
    }))

  const setNote = (id, text) =>
    setSaved((s) => ({ ...s, notes: { ...s.notes, [id]: text } }))

  const isCompleted = (id) => saved.completed.includes(id)
  const toggleComplete = (id) =>
    setSaved((s) => ({
      ...s,
      completed: s.completed.includes(id)
        ? s.completed.filter((c) => c !== id)
        : [...s.completed, id],
    }))

  const value = {
    saved,
    notes: saved.notes,
    isSaved,
    toggleSave,
    mapSaved,
    toggleMap,
    setNote,
    isCompleted,
    toggleComplete,
  }

  return <SavedContext.Provider value={value}>{children}</SavedContext.Provider>
}

export const useSaved = () => {
  const ctx = useContext(SavedContext)
  if (!ctx) throw new Error('useSaved must be used within SavedProvider')
  return ctx
}
