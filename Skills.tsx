import { motion } from 'framer-motion';
import { 
  BookOpen, 
  Code, 
  BarChart3, 
  Users, 
  Globe, 
  Palette, 
  Brain,
  Target,
  Lightbulb,
  TrendingUp
} from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: "Compétences Pédagogiques",
      icon: <BookOpen size={32} />,
      color: "from-blue-500 to-cyan-500",
      skills: [
        { name: "Conception de cours", level: 90 },
        { name: "Création de supports interactifs", level: 85 },
        { name: "Gestion de classe", level: 80 },
        { name: "Animation pédagogique", level: 95 },
        { name: "Évaluation des apprentissages", level: 75 }
      ]
    },
    {
      title: "Compétences Technologiques",
      icon: <Code size={32} />,
      color: "from-green-500 to-emerald-500",
      skills: [
        { name: "Plateformes éducatives (Moodle, Google Classroom)", level: 85 },
        { name: "Outils multimédias (Canva, Genially, Prezi)", level: 90 },
        { name: "Développement web (HTML, CSS, JavaScript)", level: 75 },
        { name: "Montage vidéo/audio", level: 70 },
        { name: "Microsoft Teams", level: 80 }
      ]
    },
    {
      title: "Compétences Méthodologiques",
      icon: <BarChart3 size={32} />,
      color: "from-purple-500 to-violet-500",
      skills: [
        { name: "Conception et analyse de questionnaires", level: 85 },
        { name: "Analyse qualitative", level: 80 },
        { name: "Gestion de projets éducatifs", level: 90 },
        { name: "Recherche académique", level: 85 },
        { name: "Méthodologie de recherche", level: 80 }
      ]
    },
    {
      title: "Compétences de Leadership",
      icon: <Users size={32} />,
      color: "from-orange-500 to-red-500",
      skills: [
        { name: "Gestion d'équipe", level: 90 },
        { name: "Coordination de projets", level: 95 },
        { name: "Animation de réunions", level: 85 },
        { name: "Prise de décision", level: 80 },
        { name: "Motivation d'équipe", level: 90 }
      ]
    },
    {
      title: "Communication & Relations",
      icon: <Globe size={32} />,
      color: "from-teal-500 to-blue-500",
      skills: [
        { name: "Communication publique", level: 85 },
        { name: "Présentation orale", level: 90 },
        { name: "Rédaction académique", level: 85 },
        { name: "Relations partenariales", level: 80 },
        { name: "Communication interculturelle", level: 85 }
      ]
    },
    {
      title: "Créativité & Innovation",
      icon: <Palette size={32} />,
      color: "from-pink-500 to-rose-500",
      skills: [
        { name: "Conception créative", level: 90 },
        { name: "Innovation pédagogique", level: 85 },
        { name: "Design d'expérience utilisateur", level: 75 },
        { name: "Pensée créative", level: 90 },
        { name: "Résolution créative de problèmes", level: 85 }
      ]
    }
  ];

  const personalQualities = [
    {
      title: "Adaptabilité",
      description: "Capacité à s'adapter rapidement aux nouveaux environnements et défis",
      icon: <Target size={24} />,
      color: "from-blue-400 to-blue-600"
    },
    {
      title: "Initiative",
      description: "Proactivité dans la proposition et la mise en œuvre de nouvelles idées",
      icon: <Lightbulb size={24} />,
      color: "from-yellow-400 to-orange-600"
    },
    {
      title: "Empathie",
      description: "Compréhension et prise en compte des besoins des autres",
      icon: <Users size={24} />,
      color: "from-green-400 to-green-600"
    },
    {
      title: "Persévérance",
      description: "Détermination à surmonter les obstacles et atteindre les objectifs",
      icon: <Brain size={24} />,
      color: "from-purple-400 to-purple-600"
    },
    {
      title: "Curiosité intellectuelle",
      description: "Soif d'apprendre et de découvrir de nouvelles connaissances",
      icon: <BookOpen size={24} />,
      color: "from-indigo-400 to-indigo-600"
    },
    {
      title: "Esprit analytique",
      description: "Capacité à analyser et synthétiser des informations complexes",
      icon: <TrendingUp size={24} />,
      color: "from-teal-400 to-teal-600"
    }
  ];

  const SkillBar = ({ skill, delay }) => (
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay }}
      className="mb-4"
    >
      <div className="flex justify-between mb-2">
        <span className="text-white font-medium">{skill.name}</span>
        <span className="text-white/60">{skill.level}%</span>
      </div>
      <div className="w-full bg-white/10 rounded-full h-2 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${skill.level}%` }}
          transition={{ duration: 1, delay: delay + 0.2 }}
          className="h-full bg-gradient-to-r from-blue-400 to-purple-400 rounded-full"
        />
      </div>
    </motion.div>
  );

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
          <h1 className="text-5xl font-bold text-white mb-6">Compétences Clés</h1>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-purple-400 mx-auto mb-8"></div>
          <p className="text-xl text-white/80 max-w-4xl mx-auto leading-relaxed">
            Un éventail de compétences développées à travers l'expérience académique, 
            professionnelle et associative
          </p>
        </motion.div>

        {/* Skills Categories */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-20">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: categoryIndex * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20 relative overflow-hidden group"
            >
              {/* Background gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
              
              {/* Content */}
              <div className="relative z-10">
                {/* Header */}
                <div className="flex items-center gap-4 mb-8">
                  <div className={`w-16 h-16 bg-gradient-to-br ${category.color} rounded-full flex items-center justify-center`}>
                    {category.icon}
                  </div>
                  <h2 className="text-2xl font-bold text-white">{category.title}</h2>
                </div>

                {/* Skills */}
                <div className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <SkillBar 
                      key={skillIndex}
                      skill={skill}
                      delay={categoryIndex * 0.1 + skillIndex * 0.05}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Personal Qualities */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold text-white text-center mb-12">Qualités Personnelles</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {personalQualities.map((quality, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ 
                  scale: 1.05,
                  rotateY: 5,
                  boxShadow: "0 20px 40px rgba(0,0,0,0.3)"
                }}
                className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 text-center group relative overflow-hidden"
              >
                {/* Background gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${quality.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
                
                {/* Content */}
                <div className="relative z-10">
                  <div className={`w-12 h-12 bg-gradient-to-br ${quality.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
                    {quality.icon}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{quality.title}</h3>
                  <p className="text-white/80 text-sm leading-relaxed">
                    {quality.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Skills Summary */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="bg-gradient-to-br from-indigo-600/20 to-purple-600/20 backdrop-blur-md rounded-3xl p-8 border border-white/20"
        >
          <h2 className="text-3xl font-bold text-white text-center mb-8">Synthèse des Compétences</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-400 mb-2">6</div>
              <div className="text-white/80">Catégories de compétences</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-purple-400 mb-2">30+</div>
              <div className="text-white/80">Compétences spécialisées</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-green-400 mb-2">4</div>
              <div className="text-white/80">Langues maîtrisées</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-orange-400 mb-2">85%</div>
              <div className="text-white/80">Niveau moyen</div>
            </div>
          </div>

          <div className="mt-8 text-center">
            <p className="text-white/90 leading-relaxed max-w-3xl mx-auto">
              Cette combinaison unique de compétences techniques, pédagogiques et humaines 
              me permet d'aborder les défis de l'éducation moderne avec une approche holistique 
              et innovante, alliant tradition académique et technologies de pointe.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Skills;