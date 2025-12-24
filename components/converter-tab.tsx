"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { ArrowRight, Copy, Download, Share2, FileJson, FileCode, RefreshCw } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import {
  convertJsonToXml,
  convertXmlToJson,
  validateJson,
  validateXml,
  formatJson,
  formatXml,
  minifyJson,
  minifyXml,
} from "@/lib/converter"
import { saveToHistory } from "@/lib/history"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export function ConverterTab() {
  const [inputFormat, setInputFormat] = useState<"json" | "xml">("json")
  const [inputText, setInputText] = useState("")
  const [outputText, setOutputText] = useState("")
  const [error, setError] = useState("")
  const { toast } = useToast()

  const handleConvert = () => {
    setError("")
    try {
      let result = ""

      if (inputFormat === "json") {
        const validation = validateJson(inputText)
        if (!validation.valid) {
          setError(validation.error || "Некорректный JSON")
          return
        }
        result = convertJsonToXml(inputText)
      } else {
        const validation = validateXml(inputText)
        if (!validation.valid) {
          setError(validation.error || "Некорректный XML")
          return
        }
        result = convertXmlToJson(inputText)
      }

      setOutputText(result)

      // Save to history
      saveToHistory({
        inputFormat,
        outputFormat: inputFormat === "json" ? "xml" : "json",
        input: inputText,
        output: result,
      })

      toast({
        title: "Конвертация успешна",
        description: `Преобразовано ${inputFormat.toUpperCase()} в ${inputFormat === "json" ? "XML" : "JSON"}`,
      })
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Ошибка конвертации"
      setError(errorMessage)
      toast({
        title: "Ошибка конвертации",
        description: errorMessage,
        variant: "destructive",
      })
    }
  }

  const handleFormat = () => {
    try {
      if (inputFormat === "json") {
        const formatted = formatJson(inputText)
        setInputText(formatted)
      } else {
        const formatted = formatXml(inputText)
        setInputText(formatted)
      }
      toast({
        title: "Форматирование выполнено",
      })
    } catch (err) {
      toast({
        title: "Ошибка форматирования",
        description: err instanceof Error ? err.message : "Не удалось отформатировать",
        variant: "destructive",
      })
    }
  }

  const handleMinify = () => {
    try {
      if (inputFormat === "json") {
        const minified = minifyJson(inputText)
        setInputText(minified)
      } else {
        const minified = minifyXml(inputText)
        setInputText(minified)
      }
      toast({
        title: "Минификация выполнена",
      })
    } catch (err) {
      toast({
        title: "Ошибка минификации",
        description: err instanceof Error ? err.message : "Не удалось минифицировать",
        variant: "destructive",
      })
    }
  }

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text)
    toast({
      title: "Скопировано в буфер обмена",
    })
  }

  const handleDownload = (text: string, format: string) => {
    const blob = new Blob([text], { type: "text/plain" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `converted.${format}`
    a.click()
    URL.revokeObjectURL(url)
    toast({
      title: "Успешно загружено",
    })
  }

  const handleShare = async (text: string) => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: "Data Format Converter",
          text: text,
        })
      } catch (err) {
        // User cancelled share
      }
    } else {
      handleCopy(text)
    }
  }

  const swapFormats = () => {
    setInputFormat(inputFormat === "json" ? "xml" : "json")
    setInputText(outputText)
    setOutputText(inputText)
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              {inputFormat === "json" ? (
                <FileJson className="w-5 h-5 text-primary" />
              ) : (
                <FileCode className="w-5 h-5 text-primary" />
              )}
              Входные данные
            </CardTitle>
            <Select value={inputFormat} onValueChange={(value) => setInputFormat(value as "json" | "xml")}>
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
            <Label htmlFor="input">Введите данные {inputFormat.toUpperCase()}</Label>
            <Textarea
              id="input"
              placeholder={`Вставьте ваш ${inputFormat.toUpperCase()} сюда...`}
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              className="min-h-[400px] font-mono text-sm mt-2"
            />
          </div>

          {error && (
            <div className="bg-destructive/10 border border-destructive text-destructive px-4 py-3 rounded-lg text-sm">
              {error}
            </div>
          )}

          <div className="flex flex-wrap gap-2">
            <Button onClick={handleConvert} className="flex-1">
              <ArrowRight className="w-4 h-4 mr-2" />
              Конвертировать
            </Button>
            <Button variant="outline" onClick={handleFormat}>
              Форматировать
            </Button>
            <Button variant="outline" onClick={handleMinify}>
              Минифицировать
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              {inputFormat === "json" ? (
                <FileCode className="w-5 h-5 text-accent" />
              ) : (
                <FileJson className="w-5 h-5 text-accent" />
              )}
              Результат
            </CardTitle>
            <Button variant="ghost" size="icon" onClick={swapFormats} disabled={!outputText}>
              <RefreshCw className="w-4 h-4" />
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="output">Результат {inputFormat === "json" ? "XML" : "JSON"}</Label>
            <Textarea
              id="output"
              placeholder="Преобразованные данные появятся здесь..."
              value={outputText}
              readOnly
              className="min-h-[400px] font-mono text-sm mt-2 bg-muted/30"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            <Button variant="outline" onClick={() => handleCopy(outputText)} disabled={!outputText} className="flex-1">
              <Copy className="w-4 h-4 mr-2" />
              Копировать
            </Button>
            <Button
              variant="outline"
              onClick={() => handleDownload(outputText, inputFormat === "json" ? "xml" : "json")}
              disabled={!outputText}
            >
              <Download className="w-4 h-4 mr-2" />
              Скачать
            </Button>
            <Button variant="outline" onClick={() => handleShare(outputText)} disabled={!outputText}>
              <Share2 className="w-4 h-4 mr-2" />
              Поделиться
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
