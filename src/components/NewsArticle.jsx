import { Button } from './ui/button.jsx'
import { Calendar, MapPin, ArrowLeft } from 'lucide-react'
import { newsArticles } from '@/lib/newsData.js'

export default function NewsArticle({ articleId, navigateToPage }) {
  const article = newsArticles.find((item) => item.id === Number(articleId))

  if (!article) {
    return (
      <div className="min-h-screen bg-white pt-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">Новость не найдена</h1>
          <p className="text-gray-600 mb-8">
            Возможно, материал был обновлён или удалён. Вернитесь в раздел новостей, чтобы посмотреть актуальные публикации.
          </p>
          <Button className="ct-btn-primary" onClick={() => navigateToPage && navigateToPage('news')}>
            Вернуться к новостям
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white pt-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <Button
          variant="ghost"
          className="flex items-center mb-8 text-gray-600 hover:text-[var(--ct-primary)]"
          onClick={() => navigateToPage && navigateToPage('news')}
        >
          <ArrowLeft className="mr-2" size={18} />
          К списку новостей
        </Button>

        <article>
          <header className="mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">{article.title}</h1>
            <div className="flex flex-wrap items-center text-gray-500">
              <Calendar className="mr-2" size={18} />
              {article.date}
              <MapPin className="ml-4 mr-2" size={18} />
              {article.location}
            </div>
          </header>

          <div className="mb-10">
            <img
              src={article.image}
              alt={article.title}
              className="w-full h-80 object-cover rounded-lg ct-shadow"
            />
          </div>

          <div className="prose max-w-none text-lg leading-relaxed text-gray-700">
            {article.fullText.split('\n').map((paragraph, index) => (
              <p key={index} className="mb-4">
                {paragraph}
              </p>
            ))}
          </div>
        </article>
      </div>
    </div>
  )
}
