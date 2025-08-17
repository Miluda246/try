import { motion } from 'framer-motion';
import { ChevronDown, Mail, Phone, MapPin, Calendar, LinkedinIcon, FileText } from 'lucide-react';

const Home = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 via-purple-600/20 to-indigo-800/20"></div>
        
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative z-10 text-center max-w-4xl mx-auto"
        >
          {/* Photo professionnelle */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mb-8"
          >
            <div className="w-48 h-48 mx-auto rounded-full overflow-hidden border-4 border-white/30 shadow-2xl">
              <img
                src="/src/assets/profile-photo-new.jpg"
                alt="Milouda BENHAMOU"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          {/* Nom et titre */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="text-5xl md:text-7xl font-bold text-white mb-4"
          >
            Milouda BENHAMOU
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="text-2xl md:text-3xl text-blue-200 mb-6"
          >
            Jeune chercheuse
          </motion.h2>

          {/* Phrase d'accroche */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.1 }}
            className="text-xl md:text-2xl font-light text-white/90 mb-12 italic"
          >
            "Innover pour éduquer, éduquer pour innover"
          </motion.p>

          {/* Informations de contact */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.3 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
          >
            <div className="flex items-center justify-center space-x-2 text-white/80">
              <MapPin size={20} />
              <span className="text-sm">Tabarin, Decheira, Inzegane, Agadir – Maroc</span>
            </div>
            <div className="flex items-center justify-center space-x-2 text-white/80">
              <Phone size={20} />
              <span className="text-sm">0767381689</span>
            </div>
            <div className="flex items-center justify-center space-x-2 text-white/80">
              <Mail size={20} />
              <span className="text-sm">milouda.benhamou21@gmail.com</span>
            </div>
            <div className="flex items-center justify-center space-x-2 text-white/80">
              <Calendar size={20} />
              <span className="text-sm">01/10/2002 – Célibataire</span>
            </div>
          </motion.div>

          {/* Boutons d'action */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.5 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12"
          >
            <button
              onClick={() => document.getElementById('profil')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full font-semibold transition-all transform hover:scale-105 shadow-lg"
            >
              Découvrir mon profil
            </button>
            <a
              href="/cv-milouda-2025.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/10 hover:bg-white/20 text-white px-8 py-3 rounded-full font-semibold transition-all transform hover:scale-105 backdrop-blur-md border border-white/30"
            >
              <FileText className="inline mr-2" size={20} />
              Télécharger CV
            </a>
            <a
              href="https://linkedin.com/in/milouda-b-6046242a2"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-blue-700 hover:bg-blue-800 text-white px-8 py-3 rounded-full font-semibold transition-all transform hover:scale-105 shadow-lg"
            >
              <LinkedinIcon className="inline mr-2" size={20} />
              LinkedIn
            </a>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 2 }}
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          >
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <ChevronDown size={32} className="text-white/60" />
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* Quick overview */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-white mb-6">Aperçu de mon parcours</h2>
            <p className="text-xl text-white/80 max-w-3xl mx-auto leading-relaxed">
              Passionnée par l'innovation pédagogique et l'intégration des technologies éducatives, 
              je me consacre à la recherche sur l'impact de l'intelligence artificielle dans l'éducation.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Education */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all"
            >
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FileText size={32} className="text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">Éducation</h3>
                <p className="text-white/80 mb-4">
                  Master en Technologies Éducatives et Innovation Pédagogique (2023-2025)
                </p>
                <button
                  onClick={() => document.getElementById('education')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-blue-300 hover:text-blue-200 font-semibold"
                >
                  En savoir plus →
                </button>
              </div>
            </motion.div>

            {/* Activités */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all"
            >
              <div className="text-center">
                <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <img src="https://cdn.pixabay.com/photo/2014/10/14/20/14/library-488690_150.jpg" alt="Books" className="w-8 h-8 rounded" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">Activités</h3>
                <p className="text-white/80 mb-4">
                  Plus de 20 projets associatifs et culturels menés depuis 2022
                </p>
                <button
                  onClick={() => document.getElementById('activites')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-purple-300 hover:text-purple-200 font-semibold"
                >
                  Découvrir →
                </button>
              </div>
            </motion.div>

            {/* Compétences */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all"
            >
              <div className="text-center">
                <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <img src="https://pixabay.com/get/gbd39818c203e8409b14bfcbb98c2a1ad32b89b9eff1f98a208f0a09fb4c00fa44e0272c05c0a60db5eebc7ffbeae9583defb789edacb3d02d3137023b7b08e9b_640.jpg" alt="Tech" className="w-8 h-8 rounded" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">Compétences</h3>
                <p className="text-white/80 mb-4">
                  Technologies éducatives, développement web, outils multimédias
                </p>
                <button
                  onClick={() => document.getElementById('competences')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-green-300 hover:text-green-200 font-semibold"
                >
                  Voir plus →
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;