import { motion } from 'framer-motion';
import { BookOpen, Lightbulb, Brain, Target } from 'lucide-react';

const Profile = () => {
  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl font-bold text-white mb-6">Profil Académique</h1>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-purple-400 mx-auto mb-8"></div>
        </motion.div>

        {/* Profile Description */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20 mb-12"
        >
          <div className="text-center mb-8">
            <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <BookOpen size={40} className="text-white" />
            </div>
            <h2 className="text-3xl font-bold text-white mb-6">À propos de moi</h2>
          </div>
          
          <p className="text-xl text-white/90 leading-relaxed text-center max-w-4xl mx-auto" style={{ lineHeight: '1.15' }}>
            Jeune chercheuse en sciences de l'éducation, intéressée par la recherche en innovation pédagogique 
            et l'intégration des technologies éducatives et l'usage des outils de l'IA en éducation.
          </p>
        </motion.div>

        {/* Research Topic */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="bg-gradient-to-br from-purple-600/20 to-blue-600/20 backdrop-blur-md rounded-3xl p-8 border border-white/20 mb-12"
        >
          <div className="text-center mb-8">
            <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <Brain size={40} className="text-white" />
            </div>
            <h2 className="text-3xl font-bold text-white mb-6">Sujet de Master</h2>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <h3 className="text-2xl font-semibold text-white mb-4 text-center">
              L'impact de l'intelligence artificielle générative sur les pratiques rédactionnelles 
              des futurs enseignants de la langue française
            </h3>
            <p className="text-lg text-blue-200 text-center italic">
              Cas de l'ÉSEFA
            </p>
          </div>
        </motion.div>

        {/* Research Interests */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mb-12"
        >
          <h2 className="text-3xl font-bold text-white text-center mb-12">Domaines d'intérêt</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              whileHover={{ scale: 1.05, rotateY: 5 }}
              className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 text-center"
            >
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Lightbulb size={32} className="text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Innovation Pédagogique</h3>
              <p className="text-white/80">
                Développement de nouvelles méthodes d'enseignement adaptées aux besoins contemporains
              </p>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05, rotateY: 5 }}
              className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 text-center"
            >
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <img 
                  src="https://pixabay.com/get/gbd39818c203e8409b14bfcbb98c2a1ad32b89b9eff1f98a208f0a09fb4c00fa44e0272c05c0a60db5eebc7ffbeae9583defb789edacb3d02d3137023b7b08e9b_640.jpg" 
                  alt="Technology" 
                  className="w-8 h-8 rounded"
                />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Technologies Éducatives</h3>
              <p className="text-white/80">
                Intégration efficace des outils numériques dans les processus d'apprentissage
              </p>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05, rotateY: 5 }}
              className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 text-center"
            >
              <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Brain size={32} className="text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">IA en Éducation</h3>
              <p className="text-white/80">
                Application de l'intelligence artificielle pour améliorer l'enseignement et l'apprentissage
              </p>
            </motion.div>
          </div>
        </motion.div>

        {/* Languages */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20"
        >
          <div className="text-center mb-8">
            <div className="w-20 h-20 bg-gradient-to-br from-orange-500 to-red-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <Target size={40} className="text-white" />
            </div>
            <h2 className="text-3xl font-bold text-white mb-6">Langues</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="bg-blue-600/20 rounded-lg p-4 mb-2">
                <h3 className="text-lg font-semibold text-white">Français</h3>
                <p className="text-blue-200">Courant</p>
              </div>
            </div>
            <div className="text-center">
              <div className="bg-green-600/20 rounded-lg p-4 mb-2">
                <h3 className="text-lg font-semibold text-white">Arabe</h3>
                <p className="text-green-200">Courant</p>
              </div>
            </div>
            <div className="text-center">
              <div className="bg-purple-600/20 rounded-lg p-4 mb-2">
                <h3 className="text-lg font-semibold text-white">Anglais</h3>
                <p className="text-purple-200">Intermédiaire</p>
              </div>
            </div>
            <div className="text-center">
              <div className="bg-orange-600/20 rounded-lg p-4 mb-2">
                <h3 className="text-lg font-semibold text-white">Amazigh</h3>
                <p className="text-orange-200">Langue maternelle</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Profile;