"use client"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ConverterTab } from "@/components/converter-tab"
import { AnalyzerTab } from "@/components/analyzer-tab"
import { HistoryTab } from "@/components/history-tab"
import { AboutTab } from "@/components/about-tab"
import { Header } from "@/components/header"
import { ArrowLeftRight, TreeDeciduous, History, User } from "lucide-react"

export function ConverterLayout() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 py-6 max-w-7xl">
        <Tabs defaultValue="converter" className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-6">
            <TabsTrigger value="converter" className="flex items-center gap-2">
              <ArrowLeftRight className="w-4 h-4" />
              <span className="hidden sm:inline">Конвертер</span>
            </TabsTrigger>
            <TabsTrigger value="analyzer" className="flex items-center gap-2">
              <TreeDeciduous className="w-4 h-4" />
              <span className="hidden sm:inline">Анализатор</span>
            </TabsTrigger>
            <TabsTrigger value="history" className="flex items-center gap-2">
              <History className="w-4 h-4" />
              <span className="hidden sm:inline">История</span>
            </TabsTrigger>
            <TabsTrigger value="about" className="flex items-center gap-2">
              <User className="w-4 h-4" />
              <span className="hidden sm:inline">Об авторе</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="converter">
            <ConverterTab />
          </TabsContent>

          <TabsContent value="analyzer">
            <AnalyzerTab />
          </TabsContent>

          <TabsContent value="history">
            <HistoryTab />
          </TabsContent>

          <TabsContent value="about">
            <AboutTab />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
