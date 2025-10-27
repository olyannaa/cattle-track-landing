import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Button } from '@/components/ui/button.jsx'
import { 
  Calendar, 
  User, 
  ArrowRight,
  Award,
  Megaphone,
  Zap,
  TrendingUp,
  Users,
  Building
} from 'lucide-react'
import news1 from '../assets/news_1.jpg'
import news2 from '../assets/news_2.jpg'
import news3 from '../assets/news_3.jpg'

const News = () => {
  const newsArticles = [
    {
      id: 1,
      title: "8 августа 2025 - Форум «Мясное скотоводство 2025»",
      excerpt: "8 августа в Санкт-Петербурге прошёл Всероссийский форум «Мясное скотоводство 2025 — Перезагрузка», организованный экспертами в области мясного скотоводства skotovody.com.",
      content: "8 августа в Санкт-Петербурге прошёл Всероссийский форум «Мясное скотоводство 2025 — Перезагрузка», организованный экспертами в области мясного скотоводства skotovody.com. В форуме приняли участие представители десятков регионов, ведущие фермеры и ветеринары, профессионалы и любители мясного скотоводства.\n\nКоманда Cattle-Track выступила с презентацией собственной системы цифрового учёта скота Cattle-Track и онлайн-аукциона животных skotovody.com.\n\nВо время демонстрации участникам показали, как технологии помогают автоматизировать процессы управления стадом, упростить ведение документации и сделать торговлю животными прозрачной и удобной.\n\nПо итогам форума Cattle-Track получил положительные отзывы от представителей Профессионального сообщества скотоводов мясного направления. Участники форума отметили практичность решений Cattle-Track и подчеркнули, что система закрывает один из ключевых запросов рынка — полный контроль стада в реальном времени.",
      category: 'events',
      date: '2025-08-08',
      author: 'Команда Cattle-Track',
      image: news1,
      featured: true
    },
    {
      id: 2,
      title: "26 сентября 2025 - Cattle-Track на ИТ-форуме «ПроIT»",
      excerpt: "В Кургане прошёл II Межрегиональный ИТ-форум «ПроIT. Цифровизация реального сектора экономики», посвящённый внедрению передовых технологий в промышленность и сельское хозяйство.",
      content: "В Кургане прошёл II Межрегиональный ИТ-форум «ПроIT. Цифровизация реального сектора экономики», посвящённый внедрению передовых технологий в промышленность и сельское хозяйство. Отраслевая сессия «Цифровизация сельского хозяйства и технологии будущего» проходила под модерацией Александра Жеребко, руководителя ФГБУ «Центр цифровой трансформации в сфере АПК».\n\nАртём Пшеничников, руководитель разработки программы учета, выступил с презентацией системы цифрового учёта и управления стадом крупного рогатого скота. Система позволяет управлять воспроизводством, контролировать привесы и получать аналитику по животным.\n\n«Мы стремимся сделать цифровизацию доступной каждому фермеру. Cattle-Track — это инструмент, который помогает перейти от бумажных журналов и Excel-таблиц к единой цифровой платформе управления стадом», — отметила команда проекта.\n\nПродукт вызвал большой интерес у фермеров и агропредприятий региона. Cattle-Track уже внедряется на пилотных фермах и демонстрирует устойчивые результаты по повышению эффективности управления стадом.",
      category: 'events',
      date: '2025-09-26',
      author: 'Команда Cattle-Track',
      image: news2,
      featured: true
    },
    {
      id: 3,
      title: "18 июня 2025 - Cattle-Track представил решения в Минсельхозе РФ",
      excerpt: "18 июня в Москве, в Министерстве сельского хозяйства Российской Федерации, состоялся круглый стол, посвящённый вопросам цифровизации животноводства и внедрения решений.",
      content: "18 июня в Москве, в Министерстве сельского хозяйства Российской Федерации, состоялся круглый стол под председательством заместителя министра Борового Максима Владимировича, посвящённый вопросам цифровизации животноводства и внедрения решений.\n\nОт команды Cattle-Track в мероприятии приняли участие Александр Москвин, Александр Безруков и Артём Пшеничников. Команда представила экосистему skotovody.com и систему учёта Cattle-Track, разработанную совместно с экспертами и практикующими фермерами.\n\nНа встрече обсуждались перспективы внедрения цифровых инструментов в управление поголовьем, анализ данных о продуктивности и автоматизацию процессов на фермах. Продукт вызвал высокий интерес у участников дискуссии как пример реального применения технологий в агросекторе.\n\nПредставленные инициативы были поддержаны и специалисты отметили, что решения Cattle-Track способны повысить прозрачность, управляемость и эффективность производства в мясном скотоводстве.",
      category: 'achievements',
      date: '2025-06-18',
      author: 'Команда Cattle-Track',
      image: news3,
      featured: false
    }
  ]

  const featuredNews = newsArticles.filter(article => article.featured)
  const regularNews = newsArticles.filter(article => !article.featured)

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('ru-RU', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    })
  }

  const getCategoryIcon = (categoryId) => {
    const icons = {
      achievements: Award,
      events: Users,
      updates: Zap,
      company: Building,
      industry: TrendingUp
    }
    return icons[categoryId] || Megaphone
  }

  const getCategoryName = (categoryId) => {
    const names = {
      achievements: 'Достижения',
      events: 'События',
      updates: 'Обновления',
      company: 'Компания',
      industry: 'Отрасль'
    }
    return names[categoryId] || 'Новости'
  }

  return (
    <div className="min-h-screen bg-white pt-16">
      {/* Header */}
      <section className="py-16 ct-grey-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Новости и события
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Последние обновления, достижения и события в мире Cattle-Track. 
              Следите за развитием платформы и новостями отрасли.
            </p>
          </div>
        </div>
      </section>

      {/* Featured News */}
      {featuredNews.length > 0 && (
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-8">Главные новости</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {featuredNews.map((article) => {
                const CategoryIcon = getCategoryIcon(article.category)
                return (
                  <Card key={article.id} className="feature-card hover-lift overflow-hidden">
                    <div className="aspect-video bg-gray-200 relative overflow-hidden">
                      <img 
                        src={article.image} 
                        alt={article.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                      <Badge className="absolute top-4 left-4 ct-primary-bg text-white border-0">
                        <CategoryIcon size={14} className="mr-1" />
                        {getCategoryName(article.category)}
                      </Badge>
                    </div>
                    <CardHeader>
                      <CardTitle className="text-xl line-clamp-2">{article.title}</CardTitle>
                      <CardDescription className="line-clamp-3">
                        {article.excerpt}
                      </CardDescription>
                      <div className="flex items-center justify-between text-sm text-gray-500 pt-2">
                        <div className="flex items-center space-x-4">
                          <div className="flex items-center">
                            <Calendar size={14} className="mr-1" />
                            {formatDate(article.date)}
                          </div>
                          <div className="flex items-center">
                            <User size={14} className="mr-1" />
                            {article.author}
                          </div>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <Button className="ct-btn-primary w-full">
                        Читать полностью
                        <ArrowRight size={16} className="ml-2" />
                      </Button>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>
        </section>
      )}

      {/* Regular News */}
      {regularNews.length > 0 && (
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-8">Все новости</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {regularNews.map((article) => {
                const CategoryIcon = getCategoryIcon(article.category)
                return (
                  <Card key={article.id} className="feature-card hover-lift overflow-hidden">
                    <div className="aspect-video bg-gray-200 relative overflow-hidden">
                      <img 
                        src={article.image} 
                        alt={article.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <CardHeader>
                      <div className="flex items-center justify-between mb-3">
                        <Badge className="ct-volcano-bg ct-primary-text border-0">
                          <CategoryIcon size={14} className="mr-1" />
                          {getCategoryName(article.category)}
                        </Badge>
                        <span className="text-xs text-gray-500">
                          {formatDate(article.date)}
                        </span>
                      </div>
                      <CardTitle className="text-lg line-clamp-2">{article.title}</CardTitle>
                      <CardDescription className="line-clamp-3">
                        {article.excerpt}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center text-sm text-gray-500">
                          <User size={14} className="mr-1" />
                          {article.author}
                        </div>
                        <Button variant="outline" className="ct-btn-secondary text-sm">
                          Читать
                          <ArrowRight size={14} className="ml-1" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}

export default News

