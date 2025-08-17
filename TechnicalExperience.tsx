import { motion } from 'framer-motion';
import { ExternalLink, Code, Globe, Users, BookOpen, Target } from 'lucide-react';

const TechnicalExperience = () => {
  const experiences = [
    {
      id: 1,
      year: "2022",
      title: "Bibliothèque d'échange de livres",
      description: "Création de la page web de la bibliothèque d'échange de livres entre les lecteurs du club",
      objectives: [
        "Faciliter l'échange de livres entre membres",
        "Créer une base de données interactive",
        "Promouvoir la lecture collaborative"
      ],
      technologies: ["HTML", "CSS", "JavaScript", "Base de données"],
      image: "https://cdn.pixabay.com/photo/2014/10/14/20/14/library-488690_150.jpg",
      color: "from-blue-500 to-cyan-500",
      icon: <BookOpen size={24} />
    },
    {
      id: 2,
      year: "2025",
      title: "Lugha Academy",
      description: "Création de la page web Lugha Academy pour l'apprentissage de la langue arabe pour les non-natifs",
      objectives: [
        "Développer une plateforme d'apprentissage interactive",
        "Créer des modules pédagogiques adaptés",
        "Faciliter l'accès à l'apprentissage de l'arabe"
      ],
      technologies: ["React", "Node.js", "Base de données", "API"],
      image: "https://pixabay.com/get/g2bda4193b5a88efafe24dec8ad7de5bd63bdfae1fa695423a1dc9a3851035512186456857d9c1afca1ae4174dbd640ee2613c69d0a79d2639ad8a99bfd9fc6b2_640.jpg",
      color: "from-green-500 to-emerald-500",
      icon: <Globe size={24} />
    },
    {
      id: 3,
      year: "2025",
      title: "أكاديمية الحفظ المكين",
      description: "Création de la page web أكاديمية الحفظ المكين pour l'apprentissage et la mémorisation du Coran",
      objectives: [
        "Créer une plateforme de mémorisation du Coran",
        "Développer des outils de suivi personnalisés",
        "Intégrer des fonctionnalités audio et visuelles"
      ],
      technologies: ["Vue.js", "Firebase", "Audio API", "Progressive Web App"],
      image: "https://pixabay.com/get/g50be1cea4f8b5eb90e51ea5beffc9d34d04b494eb567970a4f4a16ecdcc5f5f340f3bc2cbfba4a60e0f3fe712664fe59a2cae0725e7f5489e181f854a9c72c14_640.jpg",
      color: "from-purple-500 to-violet-500",
      icon: <Target size={24} />
    },
    {
      id: 4,
      year: "2025",
      title: "Edu Ally",
      description: "Création de la page web Edu Ally, plateforme complète pour soutenir l'apprentissage des enfants avec troubles des apprentissages",
      objectives: [
        "Développer des outils d'aide personnalisés",
        "Créer une interface adaptée aux besoins spéciaux",
        "Intégrer des fonctionnalités d'accessibilité avancées"
      ],
      technologies: ["React", "AI/ML", "Accessibility APIs", "Cloud Computing"],
      image: "https://pixabay.com/get/g4514505_640.jpg",
      color: "from-orange-500 to-red-500",
      icon: <Users size={24} />
    }
  ];

  const formations = [
    {
      title: "Formation autour du code 212",
      institution: "Centre Code 212 de l'Université Ibn Zohr (UIZ)",
      date: "Décembre 2024",
      description: "Formation intensive sur les technologies web modernes et les bonnes pratiques de développement",
      skills: [
        "Développement web fullstack",
        "Technologies modernes",
        "Bonnes pratiques de code",
        "Travail en équipe",
        "Gestion de projets tech"
      ],
      image: "https://pixabay.com/get/gbd39818c203e8409b14bfcbb98c2a1ad32b89b9eff1f98a208f0a09fb4c00fa44e0272c05c0a60db5eebc7ffbeae9583defb789edacb3d02d3137023b7b08e9b_640.jpg",
      color: "from-indigo-500 to-blue-500"
    }
  ];

  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl font-bold text-white mb-6">Expériences Techniques</h1>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-purple-400 mx-auto mb-8"></div>
          <p className="text-xl text-white/80 max-w-4xl mx-auto leading-relaxed">
            Développement de solutions numériques innovantes pour l'éducation et l'apprentissage
          </p>
        </motion.div>

        {/* Technical Projects */}
        <section className="mb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl font-bold text-white text-center mb-12">Projets Développés</h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ 
                  scale: 1.02,
                  rotateY: 2,
                  boxShadow: "0 25px 50px rgba(0,0,0,0.3)"
                }}
                className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20 group relative overflow-hidden"
              >
                {/* Background gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${exp.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
                
                {/* Content */}
                <div className="relative z-10">
                  {/* Header */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 bg-gradient-to-br ${exp.color} rounded-full flex items-center justify-center`}>
                        {exp.icon}
                      </div>
                      <div>
                        <span className="text-sm text-white/60">{exp.year}</span>
                        <h3 className="text-xl font-bold text-white">{exp.title}</h3>
                      </div>
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.1, rotate: 15 }}
                      className="text-white/60 hover:text-white p-2"
                    >
                      <ExternalLink size={20} />
                    </motion.button>
                  </div>

                  {/* Image */}
                  <div className="mb-6">
                    <img
                      src={exp.image}
                      alt={exp.title}
                      className="w-full h-40 object-cover rounded-xl"
                    />
                  </div>

                  {/* Description */}
                  <p className="text-white/90 mb-6 leading-relaxed">
                    {exp.description}
                  </p>

                  {/* Objectives */}
                  <div className="mb-6">
                    <h4 className="text-lg font-semibold text-white mb-3">Objectifs :</h4>
                    <ul className="space-y-2">
                      {exp.objectives.map((objective, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-white/80">
                          <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-2 flex-shrink-0"></div>
                          <span className="text-sm">{objective}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Technologies */}
                  <div>
                    <h4 className="text-lg font-semibold text-white mb-3">Technologies :</h4>
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech, idx) => (
                        <span
                          key={idx}
                          className={`px-3 py-1 bg-gradient-to-r ${exp.color} rounded-full text-sm text-white font-medium`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Formations */}
        <section>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl font-bold text-white text-center mb-12">Formations Techniques</h2>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            {formations.map((formation, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                whileHover={{ 
                  scale: 1.02,
                  boxShadow: "0 20px 40px rgba(0,0,0,0.3)"
                }}
                className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20 mb-8 relative overflow-hidden group"
              >
                {/* Background gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${formation.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
                
                {/* Content */}
                <div className="relative z-10 flex flex-col lg:flex-row gap-8">
                  {/* Image */}
                  <div className="lg:w-1/3">
                    <img
                      src={formation.image}
                      alt={formation.title}
                      className="w-full h-48 lg:h-full object-cover rounded-xl"
                    />
                  </div>

                  {/* Content */}
                  <div className="lg:w-2/3">
                    <div className="flex items-center gap-4 mb-4">
                      <div className={`w-12 h-12 bg-gradient-to-br ${formation.color} rounded-full flex items-center justify-center`}>
                        <Code size={24} className="text-white" />
                      </div>
                      <div>
                        <span className="text-sm text-white/60">{formation.date}</span>
                        <h3 className="text-2xl font-bold text-white">{formation.title}</h3>
                        <p className="text-blue-200">{formation.institution}</p>
                      </div>
                    </div>

                    <p className="text-white/90 mb-6 leading-relaxed">
                      {formation.description}
                    </p>

                    <div>
                      <h4 className="text-lg font-semibold text-white mb-3">Compétences acquises :</h4>
                      <div className="flex flex-wrap gap-2">
                        {formation.skills.map((skill, idx) => (
                          <span
                            key={idx}
                            className={`px-3 py-1 bg-gradient-to-r ${formation.color} rounded-full text-sm text-white font-medium`}
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Technical Skills Overview */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-20 bg-gradient-to-br from-indigo-600/20 to-purple-600/20 backdrop-blur-md rounded-3xl p-8 border border-white/20"
        >
          <h2 className="text-3xl font-bold text-white text-center mb-8">Compétences Techniques</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Code size={32} className="text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Développement Web</h3>
              <p className="text-white/80">HTML, CSS, JavaScript, React, Vue.js</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Globe size={32} className="text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Plateformes Éducatives</h3>
              <p className="text-white/80">Moodle, Google Classroom, Microsoft Teams</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users size={32} className="text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Outils Créatifs</h3>
              <p className="text-white/80">Canva, Genially, Prezi, Montage vidéo/audio</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default TechnicalExperience;