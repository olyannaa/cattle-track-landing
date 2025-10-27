import { Mail, Phone } from 'lucide-react'

function Footer({ navigateToPage }) {
  return (
    <footer className="bg-gray-800 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">ООО "Кэттл Тех"</h3>
            <p className="text-gray-300 mb-2">Специализированные решения для мясного скотоводства</p>
          </div>
          
          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Контакты</h3>
            <div className="space-y-2 text-gray-300">
              <div className="flex items-center">
                <Mail size={16} className="mr-2" />
                <a href="mailto:info@cattle-track.ru" className="hover:text-white transition-colors">
                  info@cattle-track.ru
                </a>
              </div>
              <div className="flex items-center">
                <Phone size={16} className="mr-2" />
                <a href="tel:+74951234567" className="hover:text-white transition-colors">
                  +7 (495) 123-45-67
                </a>
              </div>
            </div>
          </div>
          
          {/* Legal Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Правовая информация</h3>
            <div className="space-y-2">
              <button 
                onClick={() => navigateToPage && navigateToPage('legal')}
                className="text-gray-300 hover:text-white text-left block transition-colors"
              >
                Пользовательское соглашение
              </button>
              <button 
                onClick={() => navigateToPage && navigateToPage('legal')}
                className="text-gray-300 hover:text-white text-left block transition-colors"
              >
                Политика конфиденциальности
              </button>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="text-gray-400">&copy; 2025 ООО "Кэттл Тех". Все права защищены.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
