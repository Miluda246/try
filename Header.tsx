import { useState } from 'react';
import { motion } from 'framer-motion';
import { Menu, X, FileText } from 'lucide-react';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navigation = [
    { name: 'Accueil', href: '#accueil' },
    { name: 'Profil', href: '#profil' },
    { name: 'Éducation', href: '#education' },
    { name: 'Activités', href: '#activites' },
    { name: 'Expérience Technique', href: '#experience-technique' },
    { name: 'Compétences', href: '#competences' },
    { name: 'Contact', href: '#contact' },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsOpen(false);
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8 }}
      className="bg-white/10 backdrop-blur-md border-b border-white/20 sticky top-0 z-50"
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <button 
              onClick={() => scrollToSection('#accueil')}
              className="text-2xl font-bold text-white hover:text-white/80 transition-colors"
            >
              Milouda BENHAMOU
            </button>
          </div>

          {/* Desktop menu */}
          <div className="hidden md:flex items-center space-x-4">
            {navigation.map((item) => (
              <button
                key={item.name}
                onClick={() => scrollToSection(item.href)}
                className="px-3 py-2 rounded-md text-sm font-medium transition-colors text-white/80 hover:text-white hover:bg-white/10"
              >
                {item.name}
              </button>
            ))}
            <a
              href="/cv-milouda-2025.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-all flex items-center space-x-2"
            >
              <FileText size={16} />
              <span>CV PDF</span>
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white hover:text-white/80 p-2"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden bg-white/10 backdrop-blur-md rounded-lg mt-2 p-4"
          >
            {navigation.map((item) => (
              <button
                key={item.name}
                onClick={() => scrollToSection(item.href)}
                className="block w-full text-left px-3 py-2 rounded-md text-base font-medium mb-2 transition-colors text-white/80 hover:text-white hover:bg-white/10"
              >
                {item.name}
              </button>
            ))}
            <a
              href="/cv-milouda-2025.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full text-left bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded-md text-base font-medium transition-all mt-4"
              onClick={() => setIsOpen(false)}
            >
              <FileText className="inline mr-2" size={16} />
              CV PDF
            </a>
          </motion.div>
        )}
      </nav>
    </motion.header>
  );
};

export default Header;