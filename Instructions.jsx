import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Button } from '@/components/ui/button.jsx'
import {
  FileText,
  Video,
  Download,
  Play,
  BookOpen,
  Users,
  Settings,
  BarChart3
} from 'lucide-react'

const Instructions = () => {
  const instructionCategories = [
    {
      title: "Начало работы",
      description: "Основы работы с системой Cattle-Track",
      icon: BookOpen,
      materials: [
        {
          type: "video",
          title: "Первые шаги в Cattle-Track",
          description: "Обзор интерфейса и основных функций",
          duration: "15 мин",
          format: "MP4"
        },
        {
          type: "document",
          title: "Руководство по быстрому старту",
          description: "Пошаговая инструкция для новых пользователей",
          pages: "24 стр.",
          format: "PDF"
        }
      ]
    },
    {
      title: "Регистрация животных",
      description: "Добавление и управление данными о животных",
      icon: Users,
      materials: [
        {
          type: "video",
          title: "Регистрация нового животного",
          description: "Подробный процесс внесения данных",
          duration: "12 мин",
          format: "MP4"
        },
        {
          type: "document",
          title: "Справочник по меткам и идентификации",
          description: "Стандарты маркировки и учета",
          pages: "18 стр.",
          format: "PDF"
        },
        {
          type: "video",
          title: "Массовый импорт данных",
          description: "Загрузка данных из Excel файлов",
          duration: "8 мин",
          format: "MP4"
        }
      ]
    },
    {
      title: "Ветеринарный учет",
      description: "Управление здоровьем и лечением животных",
      icon: Settings,
      materials: [
        {
          type: "document",
          title: "Ветеринарные протоколы",
          description: "Стандартные процедуры и документооборот",
          pages: "32 стр.",
          format: "PDF"
        },
        {
          type: "video",
          title: "Планирование вакцинаций",
          description: "Создание календаря ветеринарных мероприятий",
          duration: "20 мин",
          format: "MP4"
        }
      ]
    },
    {
      title: "Отчеты и аналитика",
      description: "Генерация отчетов и анализ данных",
      icon: BarChart3,
      materials: [
        {
          type: "video",
          title: "Создание отчетов",
          description: "Настройка и генерация различных отчетов",
          duration: "18 мин",
          format: "MP4"
        },
        {
          type: "document",
          title: "Руководство по аналитике",
          description: "Интерпретация данных и ключевые показатели",
          pages: "28 стр.",
          format: "PDF"
        }
      ]
    }
  ]

  const getMaterialIcon = (type) => {
    return type === 'video' ? Video : FileText
  }

  const getMaterialBadgeColor = (type) => {
    return type === 'video' ? 'ct-primary-bg text-white' : 'ct-volcano-bg ct-primary-text'
  }

  return (
    <div className="min-h-screen bg-white pt-16">
      {/* Header */}
      <section className="py-16 ct-grey-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Инструкции и обучение
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Полное руководство по работе с системой Cattle-Track.
              Видеоуроки, документация и практические примеры для эффективного использования платформы.
            </p>
            <div className="mt-8 p-6 bg-gradient-to-r from-[var(--ct-primary)] to-[var(--ct-volcano-accent)] text-white rounded-lg shadow-lg text-center relative overflow-hidden">
              <div className="absolute -top-5 -left-5 w-20 h-20 bg-white/10 rounded-full"></div>
              <div className="absolute -bottom-5 -right-5 w-20 h-20 bg-white/10 rounded-full"></div>
              <h3 className="text-xl font-bold mb-2 relative z-10">
                Раздел в разработке
              </h3>
              <p className="text-md relative z-10">
                Материалы для обучения находятся в процессе подготовки и будут доступны в ближайшее время.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Instructions Content */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-5">
            {instructionCategories.map((category, categoryIndex) => {
              const IconComponent = category.icon
              return (
                <div key={categoryIndex}>
                  <div className="flex items-center space-x-4 mb-8">
                    <div className="w-12 h-12 ct-volcano-bg rounded-lg flex items-center justify-center">
                      <IconComponent className="ct-primary-text" size={24} />
                    </div>
                    <div>
                      <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
                        {category.title}
                      </h2>
                      <p className="text-gray-600 mt-1">
                        {category.description}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {category.materials.map((material, materialIndex) => {
                      const MaterialIcon = getMaterialIcon(material.type)
                      return (
                        <Card key={materialIndex} className="feature-card hover-lift">
                          <CardHeader>
                            <div className="flex items-start justify-between mb-4">
                              <div className="w-12 h-12 ct-volcano-bg rounded-lg flex items-center justify-center mb-4">
                                <MaterialIcon className="ct-primary-text" size={20} />
                              </div>
                              <Badge className={`${getMaterialBadgeColor(material.type)} border-0`}>
                                {material.type === 'video' ? 'Видео' : 'Документ'}
                              </Badge>
                            </div>
                            <CardTitle className="text-lg">{material.title}</CardTitle>
                            <CardDescription className="text-sm">
                              {material.description}
                            </CardDescription>
                          </CardHeader>
                          <CardContent>
                            <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                              <span>
                                {material.duration || `${material.pages}`}
                              </span>
                              <span className="font-medium">
                                {material.format}
                              </span>
                            </div>
                            <div className="flex space-x-2">
                              {material.type === 'video' ? (
                                <Button className="flex-1 ct-btn-primary text-sm">
                                  <Play size={16} className="mr-2" />
                                  Смотреть
                                </Button>
                              ) : (
                                <Button className="flex-1 ct-btn-primary text-sm">
                                  <Download size={16} className="mr-2" />
                                  Скачать
                                </Button>
                              )}
                              <Button variant="outline" className="ct-btn-secondary text-sm px-3">
                                <BookOpen size={16} />
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      )
                    })}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 ct-grey-bg">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Часто задаваемые вопросы
            </h2>
            <p className="text-xl text-gray-600">
              Ответы на популярные вопросы пользователей
            </p>
          </div>

          <div className="space-y-6">
            {[
              {
                question: "Как начать работу с системой?",
                answer: "Для начала работы рекомендуем просмотреть видео 'Первые шаги в Cattle-Track' и изучить руководство по быстрому старту. Затем можно приступить к регистрации первых животных."
              },
              {
                question: "Можно ли импортировать данные из других систем?",
                answer: "Да, система поддерживает импорт данных из Excel файлов. Подробная инструкция доступна в разделе 'Регистрация животных'."
              },
              {
                question: "Как настроить автоматические отчеты?",
                answer: "Автоматические отчеты настраиваются в разделе 'Отчеты'. Вы можете выбрать периодичность, получателей и формат отчетов."
              },
              {
                question: "Есть ли техническая поддержка?",
                answer: "Да, мы предоставляем техническую поддержку всем пользователям. Обращайтесь через форму обратной связи или по указанным контактам."
              }
            ].map((faq, index) => (
              <Card key={index} className="feature-card">
                <CardHeader>
                  <CardTitle className="text-lg text-gray-900">
                    {faq.question}
                  </CardTitle>
                  <CardDescription className="text-gray-600 leading-relaxed">
                    {faq.answer}
                  </CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Support Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="ct-volcano-bg p-8 rounded-lg">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Нужна дополнительная помощь?
            </h2>
            <p className="text-gray-600 mb-6">
              Наша команда готова помочь вам освоить все возможности системы Cattle-Track
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="ct-btn-primary">
                Связаться с поддержкой
              </Button>
              <Button variant="outline" className="ct-btn-secondary">
                Заказать обучение
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Instructions
