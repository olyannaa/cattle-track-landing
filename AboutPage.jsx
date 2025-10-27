import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx';
import { CheckCircle, Award, Users, Lightbulb } from 'lucide-react';
// Use explicit path from repo root to the assets in `src/assets` so the
// bundler (Vite) resolves image imports correctly on Windows and other OSes.
import veterinarianWithCattle from './src/assets/veterinarian_with_cattle-BqfK4xu2.png';
import farmerWithPhone from './src/assets/farmer_with_phone-sMFHoefr.png';

const AboutPage = () => {
  return (
  <div className="min-h-screen bg-white pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            О продукте Cattle-Track
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Cattle-Track — это инновационная цифровая платформа, разработанная специально для мясного скотоводства.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Что такое Cattle-Track?
            </h2>
            <p className="text-lg text-gray-700 mb-6">
              Приложение предоставляет полный контроль над стадом, автоматизируя учет, сбор аналитики и генерацию отчетов.
            </p>
            <p className="text-lg text-gray-700 mb-6">
              Наша цель — упростить управление фермерским хозяйством, повысить продуктивность стада и помочь вам принимать обоснованные решения на основе точных данных. Cattle-Track — это ваш надежный партнер в мире современного мясного скотоводства.
            </p>
          </div>
          <div className="relative">
            <div className="relative z-10">
              <img 
                src={veterinarianWithCattle} 
                alt="Ветеринар работает с крупным рогатым скотом" 
                className="w-full h-auto rounded-lg ct-shadow hover-lift"
              />
            </div>
            <div className="absolute -top-4 -right-4 w-full h-full ct-volcano-bg rounded-lg -z-10"></div>
          </div>
        </div>

      

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div className="relative order-2 lg:order-1">
            <div className="relative z-10">
              <img 
                src={farmerWithPhone} 
                alt="Фермер использует мобильное приложение рядом с быком" 
                className="w-full h-auto rounded-lg ct-shadow hover-lift"
              />
            </div>
            <div className="absolute -bottom-4 -left-4 w-full h-full ct-volcano-bg rounded-lg -z-10"></div>
          </div>
          <div className="order-1 lg:order-2">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Наши принципы
            </h2>
            {/* paragraph removed as requested */}
            <ul className="space-y-4">
              <li className="flex items-center">
                <CheckCircle className="ct-primary-text mr-3" size={20} />
                <span className="text-gray-700">Простота использования</span>
              </li>
              <li className="flex items-center">
                <CheckCircle className="ct-primary-text mr-3" size={20} />
                <span className="text-gray-700">Научный подход</span>
              </li>
              <li className="flex items-center">
                <CheckCircle className="ct-primary-text mr-3" size={20} />
                <span className="text-gray-700">Постоянное развитие</span>
              </li>
              <li className="flex items-center">
                <CheckCircle className="ct-primary-text mr-3" size={20} />
                <span className="text-gray-700">Поддержка пользователей</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Почему выбирают Cattle-Track?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Наша платформа объединяет передовые технологии с глубоким пониманием потребностей животноводства
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <Card className="feature-card hover-lift text-center">
            <CardHeader>
              <div className="w-16 h-16 ct-volcano-bg rounded-lg flex items-center justify-center mx-auto mb-4">
                <Award className="ct-primary-text" size={32} />
              </div>
              <CardTitle>Экспертность</CardTitle>
              <CardDescription>
                Разработано ведущими ветеринарами и зоотехниками
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="feature-card hover-lift text-center">
            <CardHeader>
              <div className="w-16 h-16 ct-volcano-bg rounded-lg flex items-center justify-center mx-auto mb-4">
                <Users className="ct-primary-text" size={32} />
              </div>
              <CardTitle>Сообщество</CardTitle>
              <CardDescription>
                Более 15 предприятий уже используют нашу платформу
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="feature-card hover-lift text-center">
            <CardHeader>
              <div className="w-16 h-16 ct-volcano-bg rounded-lg flex items-center justify-center mx-auto mb-4">
                <Lightbulb className="ct-primary-text" size={32} />
              </div>
              <CardTitle>Инновации</CardTitle>
              <CardDescription>
                Постоянное внедрение новых технологий и методов
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="feature-card hover-lift text-center">
            <CardHeader>
              <div className="w-16 h-16 ct-volcano-bg rounded-lg flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="ct-primary-text" size={32} />
              </div>
              <CardTitle>Надежность</CardTitle>
              <CardDescription>
                Стабильная работа и круглосуточная техническая поддержка
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
