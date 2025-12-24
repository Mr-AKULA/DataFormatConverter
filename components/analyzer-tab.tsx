"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { analyzeStructure, type StructureAnalysis } from "@/lib/analyzer"
import { CheckCircle2, XCircle, AlertCircle, FileJson, FileCode } from "lucide-react"

export function AnalyzerTab() {
  const [format, setFormat] = useState<"json" | "xml">("json")
  const [inputText, setInputText] = useState("")
  const [analysis, setAnalysis] = useState<StructureAnalysis | null>(null)

  const handleAnalyze = () => {
    const result = analyzeStructure(inputText, format)
    setAnalysis(result)
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              {format === "json" ? (
                <FileJson className="w-5 h-5 text-primary" />
              ) : (
                <FileCode className="w-5 h-5 text-primary" />
              )}
              Входные данные
            </CardTitle>
            <Select value={format} onValueChange={(value) => setFormat(value as "json" | "xml")}>
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="json">JSON</SelectItem>
                <SelectItem value="xml">XML</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="analyze-input">Введите данные {format.toUpperCase()} для анализа</Label>
            <Textarea
              id="analyze-input"
              placeholder={`Вставьте ваш ${format.toUpperCase()} сюда...`}
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              className="min-h-[500px] font-mono text-sm mt-2"
            />
          </div>

          <Button onClick={handleAnalyze} className="w-full">
            Анализировать структуру
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Результаты анализа</CardTitle>
        </CardHeader>
        <CardContent>
          {!analysis ? (
            <div className="text-center py-12 text-muted-foreground">
              <AlertCircle className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>Введите данные и нажмите Анализировать</p>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Validation Status */}
              <div>
                <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
                  {analysis.valid ? (
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                  ) : (
                    <XCircle className="w-5 h-5 text-destructive" />
                  )}
                  Статус валидации
                </h3>
                {analysis.valid ? (
                  <Badge className="bg-green-600 text-white">Корректный {format.toUpperCase()}</Badge>
                ) : (
                  <div className="space-y-2">
                    <Badge variant="destructive">Некорректный {format.toUpperCase()}</Badge>
                    {analysis.error && (
                      <p className="text-sm text-destructive bg-destructive/10 p-3 rounded-lg">{analysis.error}</p>
                    )}
                  </div>
                )}
              </div>

              {/* Statistics */}
              {analysis.valid && analysis.stats && (
                <div>
                  <h3 className="text-sm font-semibold mb-3">Статистика</h3>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-muted p-4 rounded-lg">
                      <div className="text-2xl font-bold text-foreground">{analysis.stats.nodeCount}</div>
                      <div className="text-xs text-muted-foreground">Всего узлов</div>
                    </div>
                    <div className="bg-muted p-4 rounded-lg">
                      <div className="text-2xl font-bold text-foreground">{analysis.stats.depth}</div>
                      <div className="text-xs text-muted-foreground">Макс. глубина</div>
                    </div>
                    <div className="bg-muted p-4 rounded-lg">
                      <div className="text-2xl font-bold text-foreground">{analysis.stats.arrayCount}</div>
                      <div className="text-xs text-muted-foreground">Массивов</div>
                    </div>
                    <div className="bg-muted p-4 rounded-lg">
                      <div className="text-2xl font-bold text-foreground">{analysis.stats.objectCount}</div>
                      <div className="text-xs text-muted-foreground">Объектов</div>
                    </div>
                  </div>
                </div>
              )}

              {/* Tree Structure */}
              {analysis.valid && analysis.tree && (
                <div>
                  <h3 className="text-sm font-semibold mb-3">Дерево структуры</h3>
                  <div className="bg-muted/30 p-4 rounded-lg max-h-[400px] overflow-auto">
                    <pre className="text-xs font-mono whitespace-pre-wrap">
                      {JSON.stringify(analysis.tree, null, 2)}
                    </pre>
                  </div>
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
