import { Mail, Phone, MapPin, ExternalLink } from 'lucide-react'

export default function Footer({ navigateToPage, showInstructions = true }) {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-4">Cattle-Track</h3>
            <p className="text-gray-400 mb-4">
              Цифровая платформа для учета и управления стадом крупного рогатого скота.
            </p>
            <div className="flex space-x-4">
              <a href="https://cattle-track.ru/auth" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition">
                <ExternalLink size={20} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Продукт</h3>
            <ul className="space-y-2">
              <li>
                <button 
                  onClick={() => navigateToPage("features")}
                  className="text-gray-400 hover:text-white transition"
                >
                  Возможности
                </button>
              </li>
              <li>
                <button 
                  onClick={() => navigateToPage("about")}
                  className="text-gray-400 hover:text-white transition"
                >
                  О продукте
                </button>
              </li>
              {showInstructions && (
                <li>
                  <button 
                    onClick={() => navigateToPage("instructions")}
                    className="text-gray-400 hover:text-white transition"
                  >
                    Инструкции
                  </button>
                </li>
              )}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Компания</h3>
            <ul className="space-y-2">
              <li>
                <button 
                  onClick={() => navigateToPage("news")}
                  className="text-gray-400 hover:text-white transition"
                >
                  Новости
                </button>
              </li>
              <li>
                <a href="https://skotovody.com/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition">
                  skotovody.com
                </a>
              </li>
              <li>
                <a href="mailto:cattletrack@skotovody.com" className="text-gray-400 hover:text-white transition">
                  Поддержка
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Контакты</h3>
            <ul className="space-y-3">
              <li className="flex items-center">
                <Mail className="mr-3" size={16} />
                <a href="mailto:cattletrack@skotovody.com" className="text-gray-400 hover:text-white transition">
                  cattletrack@skotovody.com
                </a>
              </li>
              <li className="flex items-center">
                <Phone className="mr-3" size={16} />
                <a href="tel:+74951234567" className="text-gray-400 hover:text-white transition">
                  +7 (495) 123-45-67
                </a>
              </li>
              <li className="flex items-center">
                <MapPin className="mr-3" size={16} />
                <span className="text-gray-400">Россия</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2025 Cattle-Track. Все права защищены.
            </p>
              <div className="flex space-x-6 mt-4 md:mt-0">
                <button
                  onClick={() => navigateToPage('legal')}
                  className="text-gray-400 hover:text-white transition text-sm"
                >
                  Политика конфиденциальности
                </button>
                <button
                  onClick={() => navigateToPage('legal')}
                  className="text-gray-400 hover:text-white transition text-sm"
                >
                  Условия использования
                </button>
              </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
