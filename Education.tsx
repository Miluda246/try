import { motion } from 'framer-motion';
import { GraduationCap, Calendar, MapPin, FileText, Award } from 'lucide-react';

const Education = () => {
  const educationData = [
    {
      degree: "Master en Technologies Éducatives et Innovation Pédagogique",
      institution: "ESEF Agadir",
      period: "2023-2025",
      thesis: "L'impact de l'intelligence artificielle générative sur les pratiques rédactionnelles des futurs enseignants de la langue française : Cas de l'ÉSEFA",
      color: "from-blue-500 to-purple-600",
      icon: <GraduationCap size={32} />,
      image: "https://pixabay.com/get/g11f2fcaf952e1f5ed6f9b28c3d5f2ffabea3d0a61ac1a58dd232f9b3599e831302ecbb0a5fa204950bfb4a6978afcb3c3b78823c3fee3007f203d203acb94e86_640.jpg"
    },
    {
      degree: "Licence d'Éducation : Enseignement Secondaire – Langue Française",
      institution: "ESEF Agadir",
      period: "2020-2023",
      thesis: "Rapport du stage d'immersion 1 et 2 dans le milieu éducatif",
      color: "from-green-500 to-blue-600",
      icon: <FileText size={32} />,
      image: "https://pixabay.com/get/g123395edf55f34440638bfa3e12f5a75aaeee648f6f2696ea7d2b0e8f3a57ed132f71498386574a1513497a39a06af5cd68fa0aaa7c7b7a667ebef1b260f9f53_640.jpg"
    },
    {
      degree: "Baccalauréat Sciences Physiques – Option française",
      institution: "Lycée Qualifiant Aoulouz",
      period: "2020",
      thesis: "",
      color: "from-orange-500 to-red-600",
      icon: <Award size={32} />,
      image: "https://pixabay.com/get/g2bda4193b5a88efafe24dec8ad7de5bd63bdfae1fa695423a1dc9a3851035512186456857d9c1afca1ae4174dbd640ee2613c69d0a79d2639ad8a99bfd9fc6b2_640.jpg"
    }
  ];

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
          <h1 className="text-5xl font-bold text-white mb-6">Éducation</h1>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-purple-400 mx-auto mb-8"></div>
          <p className="text-xl text-white/80 max-w-3xl mx-auto leading-relaxed">
            Mon parcours académique reflète ma passion pour l'éducation et l'innovation pédagogique
          </p>
        </motion.div>

        {/* Education Timeline */}
        <div className="space-y-12">
          {educationData.map((edu, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className={`flex flex-col lg:flex-row items-center gap-8 ${
                index % 2 === 1 ? 'lg:flex-row-reverse' : ''
              }`}
            >
              {/* Education Card */}
              <div className="flex-1">
                <motion.div
                  whileHover={{ scale: 1.02, rotateY: 2 }}
                  className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20 relative overflow-hidden"
                >
                  {/* Background gradient */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${edu.color} opacity-10`}></div>
                  
                  {/* Content */}
                  <div className="relative z-10">
                    <div className="flex items-center gap-4 mb-6">
                      <div className={`w-16 h-16 bg-gradient-to-br ${edu.color} rounded-full flex items-center justify-center`}>
                        {edu.icon}
                      </div>
                      <div>
                        <div className="flex items-center gap-2 text-white/80 mb-2">
                          <Calendar size={16} />
                          <span className="font-semibold">{edu.period}</span>
                        </div>
                        <div className="flex items-center gap-2 text-white/80">
                          <MapPin size={16} />
                          <span>{edu.institution}</span>
                        </div>
                      </div>
                    </div>

                    <h3 className="text-2xl font-bold text-white mb-4 leading-tight">
                      {edu.degree}
                    </h3>

                    {edu.thesis && (
                      <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                        <h4 className="text-lg font-semibold text-white mb-2">
                          {edu.period.includes('2023') ? 'Mémoire :' : 'Projet :'}
                        </h4>
                        <p className="text-white/90 leading-relaxed" style={{ lineHeight: '1.15' }}>
                          {edu.thesis}
                        </p>
                      </div>
                    )}
                  </div>
                </motion.div>
              </div>

              {/* Visual Element */}
              <div className="flex-1 max-w-md">
                <motion.div
                  whileHover={{ scale: 1.05, rotateZ: 2 }}
                  className="relative"
                >
                  <div className="w-full h-64 rounded-2xl overflow-hidden shadow-2xl">
                    <img
                      src={edu.image}
                      alt={edu.degree}
                      className="w-full h-full object-cover"
                    />
                    <div className={`absolute inset-0 bg-gradient-to-t ${edu.color} opacity-20`}></div>
                  </div>
                  
                  {/* Floating elements */}
                  <motion.div
                    animate={{ 
                      y: [0, -10, 0],
                      rotate: [0, 5, 0]
                    }}
                    transition={{ 
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                    className={`absolute -top-4 -right-4 w-12 h-12 bg-gradient-to-br ${edu.color} rounded-full flex items-center justify-center shadow-lg`}
                  >
                    <GraduationCap size={24} className="text-white" />
                  </motion.div>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Academic Focus */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-20 bg-gradient-to-br from-indigo-600/20 to-purple-600/20 backdrop-blur-md rounded-3xl p-8 border border-white/20"
        >
          <div className="text-center">
            <h2 className="text-3xl font-bold text-white mb-6">Focus Académique</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white/10 rounded-xl p-4">
                <h3 className="text-lg font-semibold text-white mb-2">Intelligence Artificielle</h3>
                <p className="text-white/80 text-sm">Impact sur les pratiques d'enseignement</p>
              </div>
              <div className="bg-white/10 rounded-xl p-4">
                <h3 className="text-lg font-semibold text-white mb-2">Didactique du Français</h3>
                <p className="text-white/80 text-sm">Enseignement de la langue française</p>
              </div>
              <div className="bg-white/10 rounded-xl p-4">
                <h3 className="text-lg font-semibold text-white mb-2">Innovation Pédagogique</h3>
                <p className="text-white/80 text-sm">Technologies éducatives modernes</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Education;