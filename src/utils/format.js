import { NEWSPAPERS, CATEGORIES, EXAMS } from '../data/config'

export const formatDate = (iso) => {
  if (!iso) return ''
  const d = new Date(iso + 'T00:00:00')
  return d.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

export const relativeDay = (iso) => {
  const d = new Date(iso + 'T00:00:00')
  const today = new Date('2026-11-24T00:00:00')
  const diff = Math.round((today - d) / 86400000)
  if (diff === 0) return 'Today'
  if (diff === 1) return 'Yesterday'
  if (diff < 7) return `${diff} days ago`
  if (diff < 30) return `${Math.floor(diff / 7)} week${Math.floor(diff / 7) > 1 ? 's' : ''} ago`
  return `${Math.floor(diff / 30)} month${Math.floor(diff / 30) > 1 ? 's' : ''} ago`
}

export const newspaperById = (id) => NEWSPAPERS.find((n) => n.id === id) || { name: id, short: id, color: '#737373' }
export const categoryById = (id) => CATEGORIES.find((c) => c.id === id) || { name: id }
export const examById = (id) => EXAMS.find((e) => e.id === id) || { name: id }

export const categoryName = (id) => categoryById(id).name
export const newspaperName = (id) => newspaperById(id).name

export const cx = (...args) => args.filter(Boolean).join(' ')

export const readingProgress = (saved, total) =>
  total ? Math.round((saved / total) * 100) : 0
