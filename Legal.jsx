import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Button } from '@/components/ui/button.jsx'
import {
  FileText,
  Shield,
  Lock,
  Eye,
  Download,
  Calendar
} from 'lucide-react'

const Legal = () => {
  const legalDocuments = [
    {
      title: "Пользовательское соглашение",
      description: "Условия использования платформы Cattle-Track",
      lastUpdated: "15 сентября 2024",
      icon: FileText,
      content: [
        "Общие положения и определения",
        "Права и обязанности пользователей",
        "Условия предоставления услуг",
        "Ответственность сторон",
        "Порядок разрешения споров"
      ]
    },
    {
      title: "Политика конфиденциальности",
      description: "Обработка и защита персональных данных",
      lastUpdated: "10 сентября 2024",
      icon: Shield,
      content: [
        "Принципы обработки данных",
        "Категории обрабатываемых данных",
        "Цели обработки информации",
        "Права субъектов данных",
        "Меры защиты информации"
      ]
    },
    {
      title: "Условия лицензирования",
      description: "Лицензионное соглашение на использование ПО",
      lastUpdated: "1 сентября 2024",
      icon: Lock,
      content: [
        "Предмет лицензионного соглашения",
        "Права на использование ПО",
        "Ограничения использования",
        "Техническая поддержка",
        "Обновления и модификации"
      ]
    }
  ]

  const complianceInfo = [
    {
      title: "Соответствие ФЗ-152",
      description: "О персональных данных",
      icon: Eye,
      details: "Система полностью соответствует требованиям федерального закона о персональных данных"
    },
    {
      title: "Ветеринарное законодательство",
      description: "Соответствие отраслевым требованиям",
      icon: Shield,
      details: "Разработано с учетом требований ветеринарного законодательства РФ"
    },
    {
      title: "Стандарты безопасности",
      description: "Защита данных и информации",
      icon: Lock,
      details: "Применяются современные стандарты шифрования и защиты данных"
    }
  ]

  return (
    <div className="min-h-screen bg-white pt-16">
      {/* Header */}
      <section className="py-16 ct-grey-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Правовая информация
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Пользовательские соглашения, политика конфиденциальности и другие правовые документы,
              регулирующие использование платформы Cattle-Track.
            </p>
          </div>
        </div>
      </section>

      {/* Legal Documents */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Правовые документы
            </h2>
            <p className="text-xl text-gray-600">
              Актуальные версии всех правовых документов
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
            {legalDocuments.map((doc, index) => {
              const IconComponent = doc.icon
              return (
                <Card key={index} className="feature-card hover-lift h-full">
                  <CardHeader>
                    <div className="w-12 h-12 ct-volcano-bg rounded-lg flex items-center justify-center mb-4">
                      <IconComponent className="ct-primary-text" size={24} />
                    </div>
                    <CardTitle className="text-xl">{doc.title}</CardTitle>
                    <CardDescription>
                      {doc.description}
                    </CardDescription>
                    <div className="flex items-center text-sm text-gray-500 mt-2">
                      <Calendar size={16} className="mr-2" />
                      Обновлено: {doc.lastUpdated}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2 mb-6">
                      {doc.content.map((item, itemIndex) => (
                        <div key={itemIndex} className="flex items-start space-x-2">
                          <div className="w-1.5 h-1.5 ct-primary-bg rounded-full mt-2 flex-shrink-0"></div>
                          <span className="text-sm text-gray-600">{item}</span>
                        </div>
                      ))}
                    </div>
                    <div className="flex space-x-2">
                      <Button className="flex-1 ct-btn-primary text-sm">
                        <Eye size={16} className="mr-2" />
                        Читать
                      </Button>
                      <Button variant="outline" className="ct-btn-secondary text-sm px-3">
                        <Download size={16} />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Compliance Section */}
      <section className="py-20 ct-grey-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Соответствие требованиям
            </h2>
            <p className="text-xl text-gray-600">
              Cattle-Track соответствует всем необходимым правовым требованиям
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {complianceInfo.map((item, index) => {
              const IconComponent = item.icon
              return (
                <Card key={index} className="feature-card hover-lift text-center">
                  <CardHeader>
                    <div className="w-16 h-16 ct-volcano-bg rounded-lg flex items-center justify-center mx-auto mb-4">
                      <IconComponent className="ct-primary-text" size={28} />
                    </div>
                    <CardTitle className="text-lg">{item.title}</CardTitle>
                    <CardDescription className="font-medium text-gray-700">
                      {item.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {item.details}
                    </p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Detailed Legal Content */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            {/* User Agreement Details */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Основные положения пользовательского соглашения
              </h2>
              <div className="ct-volcano-bg p-6 rounded-lg">
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">1. Предмет соглашения</h3>
                    <p className="text-gray-700 text-sm leading-relaxed">
                      Настоящее соглашение определяет условия использования веб-приложения Cattle-Track
                      для учета крупного рогатого скота и управления фермерским хозяйством.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">2. Права пользователя</h3>
                    <p className="text-gray-700 text-sm leading-relaxed">
                      Пользователь имеет право использовать функционал системы в соответствии с выбранным
                      тарифным планом и настоящим соглашением.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">3. Обязанности пользователя</h3>
                    <p className="text-gray-700 text-sm leading-relaxed">
                      Пользователь обязуется предоставлять достоверную информацию и не нарушать
                      функционирование системы.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Privacy Policy Details */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Ключевые принципы обработки данных
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="feature-card">
                  <CardHeader>
                    <CardTitle className="text-lg">Минимизация данных</CardTitle>
                    <CardDescription>
                      Мы собираем только те данные, которые необходимы для предоставления услуг
                    </CardDescription>
                  </CardHeader>
                </Card>
                <Card className="feature-card">
                  <CardHeader>
                    <CardTitle className="text-lg">Прозрачность</CardTitle>
                    <CardDescription>
                      Пользователи всегда знают, какие данные собираются и для чего используются
                    </CardDescription>
                  </CardHeader>
                </Card>
                <Card className="feature-card">
                  <CardHeader>
                    <CardTitle className="text-lg">Безопасность</CardTitle>
                    <CardDescription>
                      Применяются современные методы защиты и шифрования данных
                    </CardDescription>
                  </CardHeader>
                </Card>
                <Card className="feature-card">
                  <CardHeader>
                    <CardTitle className="text-lg">Контроль</CardTitle>
                    <CardDescription>
                      Пользователи могут управлять своими данными и запрашивать их удаление
                    </CardDescription>
                  </CardHeader>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact for Legal Questions */}
      <section className="py-20 ct-grey-bg">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="ct-volcano-bg p-8 rounded-lg">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Вопросы по правовым аспектам?
            </h2>
            <p className="text-gray-600 mb-6">
              Если у вас есть вопросы по пользовательскому соглашению, политике конфиденциальности
              или другим правовым аспектам, свяжитесь с нами
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="ct-btn-primary">
                Связаться с юристом
              </Button>
              <Button variant="outline" className="ct-btn-secondary">
                Скачать все документы
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Legal
