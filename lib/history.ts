export interface HistoryEntry {
  id: string
  timestamp: number
  inputFormat: "json" | "xml"
  outputFormat: "json" | "xml"
  input: string
  output: string
}

const HISTORY_KEY = "converter_history"
const MAX_HISTORY = 50

export function getHistory(): HistoryEntry[] {
  if (typeof window === "undefined") return []

  try {
    const history = localStorage.getItem(HISTORY_KEY)
    return history ? JSON.parse(history) : []
  } catch {
    return []
  }
}

export function saveToHistory(entry: Omit<HistoryEntry, "id" | "timestamp">) {
  if (typeof window === "undefined") return

  const history = getHistory()
  const newEntry: HistoryEntry = {
    ...entry,
    id: crypto.randomUUID(),
    timestamp: Date.now(),
  }

  history.unshift(newEntry)

  if (history.length > MAX_HISTORY) {
    history.splice(MAX_HISTORY)
  }

  localStorage.setItem(HISTORY_KEY, JSON.stringify(history))
}

export function clearHistory() {
  if (typeof window === "undefined") return
  localStorage.removeItem(HISTORY_KEY)
}
