import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import {
  Menu,
  X,
  ChevronRight,
  Users,
  BarChart3,
  Shield,
  Zap,
  Heart,
  TrendingUp,
  FileText,
  Calendar,
  Mail,
  Phone
} from 'lucide-react'
import './App.css'

// Import components
import Instructions from './components/Instructions.jsx'
import Legal from './components/Legal.jsx'
import News from './components/News.jsx'
import FeaturesPage from './components/FeaturesPage.jsx'
import AboutPage from './components/AboutPage.jsx'
import Footer from './components/Footer.jsx'

// Import images
import cattleTrackLogo from './assets/cattle_track_logo.png'
import heroPrimaryImage from './assets/angus_bull_2_real-le9DotJK.jpg'
import heroSecondaryImage from './assets/angus_bull_1_real-CAkaoKhp.jpg'
import newsPreview1 from '../1.jpg'
import newsPreview2 from '../2.jpg'
import newsPreview3 from '../3.jpg'

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [currentPage, setCurrentPage] = useState('home')

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const navigateToPage = (page) => {
    setCurrentPage(page)
    setIsMenuOpen(false)
    window.scrollTo(0, 0)
  }

  const scrollToSection = (sectionId) => {
    if (currentPage !== 'home') {
      setCurrentPage('home')
      setTimeout(() => {
        const element = document.getElementById(sectionId)
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' })
        }
      }, 100)
    } else {
      const element = document.getElementById(sectionId)
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
      }
    }
    setIsMenuOpen(false)
  }

  // Render different pages based on currentPage state
  if (currentPage === 'instructions') {
    return (
      <div>
        <Navigation 
          currentPage={currentPage}
          navigateToPage={navigateToPage}
          scrollToSection={scrollToSection}
          isMenuOpen={isMenuOpen}
          toggleMenu={toggleMenu}
        />
        <Instructions />
        <Footer navigateToPage={navigateToPage} />
      </div>
    )
  }

    if (currentPage === 'about') {
    return (
      <div>
        <Navigation 
          currentPage={currentPage}
          navigateToPage={navigateToPage}
          scrollToSection={scrollToSection}
          isMenuOpen={isMenuOpen}
          toggleMenu={toggleMenu}
        />
        <AboutPage />
        <Footer navigateToPage={navigateToPage} />
      </div>
    )
  }

  if (currentPage === 'features') {
    return (
      <div>
        <Navigation 
          currentPage={currentPage}
          navigateToPage={navigateToPage}
          scrollToSection={scrollToSection}
          isMenuOpen={isMenuOpen}
          toggleMenu={toggleMenu}
        />
        <FeaturesPage />
        <Footer navigateToPage={navigateToPage} />
      </div>
    )
  }

  if (currentPage === 'news') {
    return (
      <div>
        <Navigation 
          currentPage={currentPage}
          navigateToPage={navigateToPage}
          scrollToSection={scrollToSection}
          isMenuOpen={isMenuOpen}
          toggleMenu={toggleMenu}
        />
        <News />
        <Footer navigateToPage={navigateToPage} />
      </div>
    )
  }

  // Home page content
  return (
    <div className="min-h-screen bg-white">
      <Navigation 
        currentPage={currentPage}
        navigateToPage={navigateToPage}
        scrollToSection={scrollToSection}
        isMenuOpen={isMenuOpen}
        toggleMenu={toggleMenu}
      />

      {/* Hero Section */}
      <section id="home" className="pt-8 bg-white relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-10" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%239C92AC" fill-opacity="0.12"%3E%3Cpath d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }}></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="fade-in-up">

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
                Полный контроль 
                <span className="ct-primary-text"> стада</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Cattle-track - специализированное решение для мясного скотоводства, разработанное под контролем ветеринаров и экспертов отрасли.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="https://cattle-track.ru/auth" target="_blank" rel="noopener noreferrer">
                  <Button className="ct-btn-primary text-lg px-8 py-3">
                    Начать работу
                    <ChevronRight className="ml-2" size={20} />
                  </Button>
                </a>
                <Button variant="outline" className="ct-btn-secondary text-lg px-8 py-3" onClick={() => navigateToPage("about")}>
                  Посмотреть демо
                </Button>
              </div>
              <div className="bg-gradient-to-r from-[var(--ct-primary)] to-[var(--ct-volcano-accent)] text-white p-6 rounded-lg shadow-lg text-center relative overflow-hidden mt-8">
                <div className="absolute -top-5 -left-5 w-20 h-20 bg-white/10 rounded-full"></div>
                <div className="absolute -bottom-5 -right-5 w-20 h-20 bg-white/10 rounded-full"></div>
                <h3 className="text-xl font-bold mb-2 relative z-10">
                  Cattle-Track: Абсолютно Бесплатно!
                </h3>
                <p className="text-md relative z-10">
                  Начните управлять своим стадом уже сегодня без каких-либо затрат.
                </p>
              </div>
              <div className="mt-8 flex items-center space-x-6 text-sm text-gray-600">
                <div className="flex items-center">
                  <Shield className="mr-2 ct-primary-text" size={16} />
                  Соответствие стандартам
                </div>
                <div className="flex items-center">
                  <Users className="mr-2 ct-primary-text" size={16} />
                  Работает на 15+ предприятиях
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="relative z-10">
                <img 
                  src={heroPrimaryImage} 
                  alt="Ангус бык" 
                  className="w-full h-auto rounded-lg ct-shadow hover-lift"
                />
              </div>
              <div className="absolute -top-4 -right-4 w-full h-full ct-volcano-bg rounded-lg -z-10"></div>
            </div>
          </div>
        </div>
      </section>



      {/* Features Section */}
      <section id="features" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Ключевые возможности системы
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Комплексное решение для автоматизации всех процессов мясного скотоводства
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature Cards */}
            <Card className="feature-card hover-lift">
              <CardHeader>
                <div className="w-12 h-12 ct-volcano-bg rounded-lg flex items-center justify-center mb-4">
                  <Users className="ct-primary-text" size={24} />
                </div>
                <CardTitle>Регистрация животных</CardTitle>
                <CardDescription>
                  Внесение данных о новом животном: метка, пол, возраст, происхождение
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
                  Общий реестр, фильтрация, поиск и детальная аналитика по стаду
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
                  Фиксация осеменений, диагностик, отелов и контроль репродукции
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
                  Вакцинации, обработки, перемещения и другие ветеринарные процедуры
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
                  Анализ динамики роста и эффективности откорма животных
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
                  Генерация документов для ветслужб и руководства предприятия
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* About Cattle-Track Section */}
      <section id="about-platform" className="py-20 bg-gray-100 relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-10" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%239C92AC" fill-opacity="0.12"%3E%3Cpath d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }}></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">
                О платформе Cattle-Track
              </h2>
              <ul className="space-y-4">
                <li className="flex items-center">
                  <div className="w-6 h-6 ct-primary-bg rounded-full flex items-center justify-center flex-shrink-0 mr-3">
                    <ChevronRight className="text-white" size={16} />
                  </div>
                  <span className="text-lg text-gray-700">Специализация на мясном скотоводстве</span>
                </li>
                <li className="flex items-center">
                  <div className="w-6 h-6 ct-primary-bg rounded-full flex items-center justify-center flex-shrink-0 mr-3">
                    <ChevronRight className="text-white" size={16} />
                  </div>
                  <span className="text-lg text-gray-700">Соответствие отраслевым стандартам</span>
                </li>
                <li className="flex items-center">
                  <div className="w-6 h-6 ct-primary-bg rounded-full flex items-center justify-center flex-shrink-0 mr-3">
                    <ChevronRight className="text-white" size={16} />
                  </div>
                  <span className="text-lg text-gray-700">Разработка под контролем ветеринаров</span>
                </li>
                <li className="flex items-center">
                  <div className="w-6 h-6 ct-primary-bg rounded-full flex items-center justify-center flex-shrink-0 mr-3">
                    <ChevronRight className="text-white" size={16} />
                  </div>
                  <span className="text-lg text-gray-700">Тестирование на реальных фермах</span>
                </li>
                <li className="flex items-center">
                  <div className="w-6 h-6 ct-primary-bg rounded-full flex items-center justify-center flex-shrink-0 mr-3">
                    <ChevronRight className="text-white" size={16} />
                  </div>
                  <span className="text-lg text-gray-700">Адаптивный интерфейс для всех устройств</span>
                </li>
                <li className="flex items-center">
                  <div className="w-6 h-6 ct-primary-bg rounded-full flex items-center justify-center flex-shrink-0 mr-3">
                    <ChevronRight className="text-white" size={16} />
                  </div>
                  <span className="text-lg text-gray-700">Техническая поддержка 24/7</span>
                </li>
              </ul>
            </div>
            <div className="relative">
              <img 
                src={heroSecondaryImage} 
                alt="Ангус бык" 
                className="w-full h-auto rounded-lg ct-shadow hover-lift"
              />
            </div>
          </div>
        </div>
      </section>

      {/* News Preview Section */}
      <section id="news-preview" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Новости и события
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Самые свежие новости о проекте Cattle-Track и мясном скотоводстве
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* News Cards */}
            <Card className="news-card hover-lift">
              <img src={newsPreview1} alt="Форум Мясное скотоводство 2025" className="w-full h-48 object-cover rounded-t-lg" />
              <CardHeader>
                <CardTitle>8 августа 2025 - Форум «Мясное скотоводство 2025»</CardTitle>
                <CardDescription>8 августа 2025</CardDescription>
              </CardHeader>
              <CardContent>
                <p>Всероссийский форум в Санкт-Петербурге, организованный экспертами skotovody.com. Cattle-Track получил положительные отзывы от представителей Профессионального сообщества скотоводов.</p>
              </CardContent>
            </Card>

            <Card className="news-card hover-lift">
              <img src={newsPreview2} alt="ПроIT форум" className="w-full h-48 object-cover rounded-t-lg" />
              <CardHeader>
                <CardTitle>26 сентября 2025 - Cattle-Track на ИТ-форуме «ПроIT»</CardTitle>
                <CardDescription>26 сентября 2025</CardDescription>
              </CardHeader>
              <CardContent>
                <p>II Межрегиональный ИТ-форум в Кургане. Артём Пшеничников представил систему цифрового учёта и управления стадом крупного рогатого скота.</p>
              </CardContent>
            </Card>

            <Card className="news-card hover-lift">
              <img src={newsPreview3} alt="Минсельхоз РФ" className="w-full h-48 object-cover rounded-t-lg" />
              <CardHeader>
                <CardTitle>18 июня 2025 - Cattle-Track в Минсельхозе РФ</CardTitle>
                <CardDescription>18 июня 2025</CardDescription>
              </CardHeader>
              <CardContent>
                <p>Круглый стол в Министерстве сельского хозяйства РФ. Команда представила экосистему skotovody.com и систему учёта Cattle-Track.</p>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-16">
            <Button variant="outline" className="ct-btn-secondary text-lg px-8 py-3" onClick={() => navigateToPage("news")}>
              Все новости
              <ChevronRight className="ml-2" size={20} />
            </Button>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              О нас
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Команда экспертов из разных областей - Скотоводство и IT
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-lg text-gray-700 mb-6">
                Cattle-Track — это результат сотрудничества опытных специалистов в области скотоводства и современных IT-разработчиков. Наша команда объединяет глубокие знания животноводства с передовыми технологиями.
              </p>
              <p className="text-lg text-gray-700 mb-6">
                Мы работаем в тесной интеграции с платформой <a href="https://skotovody.com/" target="_blank" rel="noopener noreferrer" className="ct-primary-text font-semibold hover:underline">skotovody.com</a>, которая является системой аукционов для торговли животными. Вместе мы создаём экосистему, которая помогает фермерам управлять своим стадом и торговать животными на едином цифровом рынке.
              </p>
              <p className="text-lg text-gray-700">
                Наша миссия — сделать мясное скотоводство более прозрачным, эффективным и доступным для каждого фермера.
              </p>
            </div>
            <div className="bg-gradient-to-br from-[var(--ct-primary)] to-[var(--ct-volcano-accent)] rounded-lg p-8 text-white">
              <h3 className="text-2xl font-bold mb-6">Интеграция со skotovody.com</h3>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <ChevronRight className="mr-3 flex-shrink-0 mt-1" size={20} />
                  <span>Управление стадом в Cattle-Track</span>
                </li>
                <li className="flex items-start">
                  <ChevronRight className="mr-3 flex-shrink-0 mt-1" size={20} />
                  <span>Прямая интеграция с аукционом skotovody.com</span>
                </li>
                <li className="flex items-start">
                  <ChevronRight className="mr-3 flex-shrink-0 mt-1" size={20} />
                  <span>Автоматическая подача данных животных на аукцион</span>
                </li>
                <li className="flex items-start">
                  <ChevronRight className="mr-3 flex-shrink-0 mt-1" size={20} />
                  <span>Единая платформа для управления и торговли</span>
                </li>
              </ul>
              <a href="https://skotovody.com/" target="_blank" rel="noopener noreferrer" className="inline-block mt-8 bg-white text-[var(--ct-primary)] font-semibold px-6 py-2 rounded-lg hover:bg-gray-100 transition">
                Перейти на skotovody.com
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Contacts Section */}
      <section id="contacts" className="py-20 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Свяжитесь с нами
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Мы всегда готовы ответить на ваши вопросы и обсудить возможности сотрудничества
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card className="contact-card hover-lift">
              <CardHeader>
                <div className="w-12 h-12 ct-volcano-bg rounded-lg flex items-center justify-center mb-4">
                  <Mail className="ct-primary-text" size={24} />
                </div>
                <CardTitle>Электронная почта</CardTitle>
                <CardDescription>
                  <a href="mailto:cattletrack@skotovody.com" className="hover:underline">cattletrack@skotovody.com</a>
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="contact-card hover-lift">
              <CardHeader>
                <div className="w-12 h-12 ct-volcano-bg rounded-lg flex items-center justify-center mb-4">
                  <Phone className="ct-primary-text" size={24} />
                </div>
                <CardTitle>Телефон</CardTitle>
                <CardDescription>
                  <a href="tel:+74951234567" className="hover:underline">+7 (495) 123-45-67</a>
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      <Footer navigateToPage={navigateToPage} />
    </div>
  );
}

function Navigation({ currentPage, navigateToPage, scrollToSection, isMenuOpen, toggleMenu }) {
  return (
    <nav className="bg-white shadow-md fixed w-full z-50 top-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <button onClick={() => navigateToPage("home")}>
                <img className="h-12 w-auto" src={cattleTrackLogo} alt="Cattle-Track Logo" />
              </button>
            </div>
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-4">
                <button
                  onClick={() => navigateToPage("features")}
                  className={`px-3 py-2 rounded-md text-sm font-medium ${currentPage === "features" ? "ct-primary-text" : "text-gray-700"} hover:ct-primary-text`}
                >
                  Возможности
                </button>
                <button
                  onClick={() => navigateToPage("about")}
                  className={`px-3 py-2 rounded-md text-sm font-medium ${currentPage === "about" ? "ct-primary-text" : "text-gray-700"} hover:ct-primary-text`}
                >
                  О продукте
                </button>
                <button
                  onClick={() => navigateToPage("news")}
                  className={`px-3 py-2 rounded-md text-sm font-medium ${currentPage === "news" ? "ct-primary-text" : "text-gray-700"} hover:ct-primary-text`}
                >
                  Новости
                </button>
                <button
                  onClick={() => navigateToPage("instructions")}
                  className={`px-3 py-2 rounded-md text-sm font-medium ${currentPage === "instructions" ? "ct-primary-text" : "text-gray-700"} hover:ct-primary-text`}
                >
                  Инструкции
                </button>
                <button
                  onClick={() => scrollToSection("contacts")}
                  className="px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:ct-primary-text"
                >
                  Контакты
                </button>
              </div>
            </div>
          </div>
          <div className="hidden md:block">
            <a href="https://cattle-track.ru/auth" target="_blank" rel="noopener noreferrer">
              <Button className="ct-btn-primary">
                Попробовать
              </Button>
            </a>
          </div>
          <div className="-mr-2 flex md:hidden">
            <button
              onClick={toggleMenu}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
            >
              <span className="sr-only">Open main menu</span>
              {isMenuOpen ? (
                <X className="block h-6 w-6" aria-hidden="true" />
              ) : (
                <Menu className="block h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <button
              onClick={() => navigateToPage("features")}
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-white hover:bg-gray-700"
            >
              Возможности
            </button>
            <button
              onClick={() => navigateToPage("about")}
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-white hover:bg-gray-700"
            >
              О продукте
            </button>
            <button
              onClick={() => navigateToPage("news")}
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-white hover:bg-gray-700"
            >
              Новости
            </button>
            <button
              onClick={() => navigateToPage("instructions")}
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-white hover:bg-gray-700"
            >
              Инструкции
            </button>
            <button
              onClick={() => scrollToSection("contacts")}
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-white hover:bg-gray-700"
            >
              Контакты
            </button>
            <a href="https://cattle-track.ru/auth" target="_blank" rel="noopener noreferrer" className="block">
              <Button className="ct-btn-primary w-full mt-2">
                Попробовать
              </Button>
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}

export default App;

