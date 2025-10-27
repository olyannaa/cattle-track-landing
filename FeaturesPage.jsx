import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx';
import { Users, BarChart3, Shield, Zap, Heart, TrendingUp, FileText, Calendar } from 'lucide-react';

const FeaturesPage = () => {
  return (
    <div className="min-h-screen bg-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-12 text-center">
          Возможности Cattle-Track
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <Card className="feature-card hover-lift">
            <CardHeader>
              <div className="w-12 h-12 ct-volcano-bg rounded-lg flex items-center justify-center mb-4">
                <Users className="ct-primary-text" size={24} />
              </div>
              <CardTitle>Регистрация животных</CardTitle>
              <CardDescription>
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
              <CardDescription>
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
              <CardDescription>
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
              <CardDescription>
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
              <CardDescription>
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
              <CardDescription>
                Генерация всех необходимых документов для ветеринарных служб, государственных органов и руководства предприятия. Настраиваемые шаблоны отчетов и экспорт данных в различные форматы.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="feature-card hover-lift">
            <CardHeader>
              <div className="w-12 h-12 ct-volcano-bg rounded-lg flex items-center justify-center mb-4">
                <Shield className="ct-primary-text" size={24} />
              </div>
              <CardTitle>Здоровье и лечение</CardTitle>
              <CardDescription>
                Учет заболеваний, проведенных лечений, использованных препаратов и результатов. История болезней каждого животного и анализ общей эпизоотической ситуации в стаде.
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default FeaturesPage;

