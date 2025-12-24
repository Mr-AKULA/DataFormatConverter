"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { getHistory, clearHistory, type HistoryEntry } from "@/lib/history"
import { Trash2, Clock, ArrowRight, FileJson, FileCode } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export function HistoryTab() {
  const [history, setHistory] = useState<HistoryEntry[]>([])
  const { toast } = useToast()

  useEffect(() => {
    setHistory(getHistory())
  }, [])

  const handleClearHistory = () => {
    clearHistory()
    setHistory([])
    toast({
      title: "История очищена",
      description: "Вся история конвертации удалена",
    })
  }

  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleString("ru-RU")
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Clock className="w-5 h-5" />
            История конвертации
          </CardTitle>
          {history.length > 0 && (
            <Button variant="destructive" size="sm" onClick={handleClearHistory}>
              <Trash2 className="w-4 h-4 mr-2" />
              Очистить всё
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent>
        {history.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground">
            <Clock className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <p>История конвертации пуста</p>
            <p className="text-sm mt-2">Ваши конвертации появятся здесь</p>
          </div>
        ) : (
          <div className="space-y-4">
            {history.map((entry) => (
              <Card key={entry.id} className="border-2">
                <CardContent className="pt-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      {entry.inputFormat === "json" ? (
                        <FileJson className="w-4 h-4 text-primary" />
                      ) : (
                        <FileCode className="w-4 h-4 text-primary" />
                      )}
                      <Badge variant="secondary">{entry.inputFormat.toUpperCase()}</Badge>
                      <ArrowRight className="w-4 h-4 text-muted-foreground" />
                      {entry.outputFormat === "json" ? (
                        <FileJson className="w-4 h-4 text-accent" />
                      ) : (
                        <FileCode className="w-4 h-4 text-accent" />
                      )}
                      <Badge variant="secondary">{entry.outputFormat.toUpperCase()}</Badge>
                    </div>
                    <span className="text-xs text-muted-foreground">{formatDate(entry.timestamp)}</span>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Входные данные</p>
                      <pre className="text-xs bg-muted p-3 rounded-lg overflow-auto max-h-32 font-mono">
                        {entry.input.slice(0, 200)}
                        {entry.input.length > 200 && "..."}
                      </pre>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Результат</p>
                      <pre className="text-xs bg-muted p-3 rounded-lg overflow-auto max-h-32 font-mono">
                        {entry.output.slice(0, 200)}
                        {entry.output.length > 200 && "..."}
                      </pre>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
