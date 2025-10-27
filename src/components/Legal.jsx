import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card.jsx'
import { Badge } from './ui/badge.jsx'
import { Button } from './ui/button.jsx'
import { ChevronRight, FileText, Shield, Users, Mail } from 'lucide-react'

export default function Legal() {
  return (
    <div className="min-h-screen bg-white pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Правовая информация
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Политика конфиденциальности и условия использования Cattle-Track
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          <Card className="hover-lift">
            <CardHeader>
              <div className="w-12 h-12 ct-volcano-bg rounded-lg flex items-center justify-center mb-4">
                <Shield className="ct-primary-text" size={24} />
              </div>
              <CardTitle>Политика конфиденциальности</CardTitle>
              <CardDescription>
                Как мы защищаем ваши данные
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-4">
                Мы серьезно относимся к защите ваших персональных данных и данных о вашем стаде. 
                Все данные шифруются и хранятся в соответствии с российским законодательством.
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Шифрование данных при передаче и хранении</li>
                <li>• Ограниченный доступ к данным</li>
                <li>• Соответствие требованиям ФЗ-152</li>
                <li>• Регулярные аудиты безопасности</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="hover-lift">
            <CardHeader>
              <div className="w-12 h-12 ct-volcano-bg rounded-lg flex items-center justify-center mb-4">
                <FileText className="ct-primary-text" size={24} />
              </div>
              <CardTitle>Условия использования</CardTitle>
              <CardDescription>
                Правила работы с платформой
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-4">
                Используя Cattle-Track, вы соглашаетесь с нашими условиями использования. 
                Платформа предоставляется бесплатно для всех пользователей.
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Бесплатное использование без ограничений</li>
                <li>• Ответственность за точность данных</li>
                <li>• Соблюдение законодательства РФ</li>
                <li>• Техническая поддержка 24/7</li>
              </ul>
            </CardContent>
          </Card>
        </div>

        <div className="bg-gray-100 rounded-lg p-8 mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 text-center">
            Соответствие стандартам
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 ct-volcano-bg rounded-lg flex items-center justify-center mx-auto mb-4">
                <Shield className="ct-primary-text" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2">ФЗ-152</h3>
              <p className="text-gray-600">О персональных данных</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 ct-volcano-bg rounded-lg flex items-center justify-center mx-auto mb-4">
                <FileText className="ct-primary-text" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2">ГОСТ Р 7.0.97-2016</h3>
              <p className="text-gray-600">Система стандартов по информации</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 ct-volcano-bg rounded-lg flex items-center justify-center mx-auto mb-4">
                <Users className="ct-primary-text" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Ветеринарные требования</h3>
              <p className="text-gray-600">Соответствие ветслужбам</p>
            </div>
          </div>
        </div>

        {/* "Вопросы по правовым аспектам?" section removed as requested */}
      </div>
    </div>
  )
}
