import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Code2, GraduationCap, Calendar } from "lucide-react"

export function AboutTab() {
  return (
    <div className="grid gap-6 max-w-4xl mx-auto">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Code2 className="w-5 h-5" />О проекте
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-muted-foreground leading-relaxed">
            Data Format Converter - это веб-приложение для конвертации данных между форматами JSON и XML. Приложение
            предоставляет функции валидации данных, анализа структуры, форматирования кода и сохранения истории
            операций.
          </p>

          <div>
            <h3 className="font-semibold mb-3">Основные возможности</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span>Двусторонняя конвертация JSON ↔ XML с сохранением структуры</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span>Валидация данных с подробными сообщениями об ошибках</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span>Анализатор структуры с визуализацией дерева и статистикой</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span>Форматирование и минификация кода</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span>Отслеживание истории конвертаций</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span>Экспорт и возможность поделиться результатами</span>
              </li>
            </ul>
          </div>

          <div className="flex flex-wrap gap-2">
            <Badge>Next.js 16</Badge>
            <Badge>React</Badge>
            <Badge>TypeScript</Badge>
            <Badge>Tailwind CSS</Badge>
            <Badge>shadcn/ui</Badge>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <GraduationCap className="w-5 h-5" />
            Об авторе
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-start gap-4">
            <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-2xl font-bold">
              АП
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold">Алексеев Павел Васильевич</h3>
              <p className="text-sm text-muted-foreground mb-2">Студент группы ИСТ-33</p>
              <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                <Calendar className="w-4 h-4" />
                <span>Дата создания: 24.12.2025</span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Данное веб-приложение разработано в рамках учебного проекта по дисциплине "Интеллектуальные системы и
                технологии". Проект демонстрирует практическое применение современных веб-технологий для создания
                инструмента конвертации и анализа структурированных данных.
              </p>
            </div>
          </div>

          <div className="border-t border-border pt-4">
            <p className="text-xs text-muted-foreground">
              Создано с использованием v0.dev • Построено на Next.js и развернуто на Vercel
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
