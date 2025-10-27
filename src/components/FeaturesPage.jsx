import { Card, CardDescription, CardHeader, CardTitle } from './ui/card.jsx'
import { Users, BarChart3, Heart, Calendar, TrendingUp, FileText } from 'lucide-react'

export default function FeaturesPage() {
  return (
    <div className="min-h-screen bg-white pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Возможности системы
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Полный набор инструментов для управления стадом, основанный на реальных задачах мясного скотоводства.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          <Card className="feature-card hover-lift">
            <CardHeader>
              <div className="w-12 h-12 ct-volcano-bg rounded-lg flex items-center justify-center mb-4">
                <Users className="ct-primary-text" size={24} />
              </div>
              <CardTitle>Регистрация животных</CardTitle>
              <CardDescription className="text-gray-600 leading-relaxed">
                Внесение данных о новом животном: метка, пол, возраст, происхождение, порода, генетика, история перемещений и многое другое. Полная карточка животного с возможностью прикрепления документов и фотографий.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="feature-card hover-lift">
            <CardHeader>
              <div className="w-12 h-12 ct-volcano-bg rounded-lg flex items-center justify-center mb-4">
                <BarChart3 className="ct-primary-text" size={24} />
              </div>
              <CardTitle>Учет и аналитика</CardTitle>
              <CardDescription className="text-gray-600 leading-relaxed">
                Общий реестр стада с мощными фильтрами и поиском. Детальная аналитика по группам животных, продуктивности, здоровью и экономическим показателям. Интерактивные графики и отчеты для принятия обоснованных решений.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="feature-card hover-lift">
            <CardHeader>
              <div className="w-12 h-12 ct-volcano-bg rounded-lg flex items-center justify-center mb-4">
                <Heart className="ct-primary-text" size={24} />
              </div>
              <CardTitle>Репродуктивный учет</CardTitle>
              <CardDescription className="text-gray-600 leading-relaxed">
                Фиксация осеменений, диагностик стельности, отелов и контроль репродуктивного цикла. Планирование случек, отслеживание сроков и анализ эффективности репродуктивных программ.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="feature-card hover-lift">
            <CardHeader>
              <div className="w-12 h-12 ct-volcano-bg rounded-lg flex items-center justify-center mb-4">
                <Calendar className="ct-primary-text" size={24} />
              </div>
              <CardTitle>Ежедневные действия</CardTitle>
              <CardDescription className="text-gray-600 leading-relaxed">
                Планирование и учет вакцинаций, обработок, перемещений, взвешиваний и других ветеринарных и зоотехнических процедур. Напоминания о предстоящих событиях и автоматическое формирование журналов.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="feature-card hover-lift">
            <CardHeader>
              <div className="w-12 h-12 ct-volcano-bg rounded-lg flex items-center justify-center mb-4">
                <TrendingUp className="ct-primary-text" size={24} />
              </div>
              <CardTitle>Контроль привесов</CardTitle>
              <CardDescription className="text-gray-600 leading-relaxed">
                Регулярный учет веса животных, анализ динамики роста и эффективности откорма. Расчет среднесуточных привесов, сравнение групп и прогнозирование сроков достижения целевого веса.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="feature-card hover-lift">
            <CardHeader>
              <div className="w-12 h-12 ct-volcano-bg rounded-lg flex items-center justify-center mb-4">
                <FileText className="ct-primary-text" size={24} />
              </div>
              <CardTitle>Автоматические отчеты</CardTitle>
              <CardDescription className="text-gray-600 leading-relaxed">
                Генерация всех необходимых документов для ветеринарных служб, государственных органов и руководства предприятия. Настраиваемые шаблоны отчетов и экспорт данных в различные форматы.
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </div>
    </div>
  )
}
