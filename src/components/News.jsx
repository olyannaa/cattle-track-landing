import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card.jsx'
import { Button } from './ui/button.jsx'
import { Calendar, MapPin, ChevronRight } from 'lucide-react'
import { newsArticles } from '@/lib/newsData.js'

export default function News({ navigateToPage }) {
  return (
    <div className="min-h-screen bg-white pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Новости и события
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Актуальные мероприятия и достижения команды Cattle-Track
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {newsArticles.map((article) => (
            <Card key={article.id} className="news-card hover-lift">
              <div className="relative overflow-hidden">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-48 object-cover rounded-t-lg transition-transform duration-300 hover:scale-105"
                />
              </div>
              <CardHeader>
                <CardTitle>{article.title}</CardTitle>
                <CardDescription className="flex items-center text-gray-500">
                  <Calendar className="mr-2" size={16} />
                  {article.date}
                  <MapPin className="ml-4 mr-2" size={16} />
                  {article.location}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {article.shortText}
                </p>
                <Button
                  className="ct-btn-primary w-full"
                  onClick={() => navigateToPage && navigateToPage(`news/${article.id}`)}
                >
                  Читать полностью
                  <ChevronRight className="ml-2" size={18} />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
