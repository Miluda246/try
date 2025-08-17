import { motion } from 'framer-motion';
import { useState } from 'react';
import { Calendar, Users, BookOpen, Heart, Award, ChevronRight, X } from 'lucide-react';

const Activities = () => {
  const [selectedActivity, setSelectedActivity] = useState(null);

  const activities = [
    // 2022
    {
      id: 1,
      year: "2022",
      date: "12 février 2022",
      title: "Fondation du club de culture et de créativité Au-delà du Livre",
      type: "Fondation",
      image: "https://cdn.pixabay.com/photo/2014/10/14/20/14/library-488690_150.jpg",
      description: "Création d'un espace dédié à la promotion de la lecture et de la créativité littéraire",
      competencies: ["Leadership", "Gestion de projet", "Animation culturelle"],
      impact: "Plus de 50 membres actifs recrutés la première année"
    },
    {
      id: 2,
      year: "2022",
      date: "24 mars 2022",
      title: "Création de la page web de la bibliothèque de partage des livres",
      type: "Technique",
      image: "https://pixabay.com/get/gbd39818c203e8409b14bfcbb98c2a1ad32b89b9eff1f98a208f0a09fb4c00fa44e0272c05c0a60db5eebc7ffbeae9583defb789edacb3d02d3137023b7b08e9b_640.jpg",
      description: "Développement d'une plateforme numérique pour faciliter l'échange de livres entre lecteurs",
      competencies: ["Développement web", "UX/UI Design", "Gestion de base de données"],
      impact: "500+ livres répertoriés et 200+ échanges facilités"
    },
    {
      id: 3,
      year: "2022",
      date: "3 avril 2022",
      title: "Organisation de la première édition de la Caravane Humanitaire 'الطفل القارئ'",
      type: "Humanitaire",
      image: "https://pixabay.com/get/gf374c7b2c8e1d71638487ffbbec9b64e77c37791dde8b9229ef9b0be257eee29662c259b4d8a5acc7f0ec2701a8bd5fe00ec820d2cbfbb48fbf1af246cb5823a_640.jpg",
      description: "Visite à la maison d'intégration sociale de l'association رابطة الخير, إنزكان pour promouvoir la lecture chez les enfants",
      competencies: ["Action sociale", "Animation pédagogique", "Coordination d'équipe"],
      impact: "30 enfants sensibilisés à l'importance de la lecture"
    },
    {
      id: 4,
      year: "2022",
      date: "2-3 décembre 2022",
      title: "Comité d'organisation de la 5ème édition du salon du livre",
      type: "Événementiel",
      image: "https://cdn.pixabay.com/photo/2016/11/18/16/49/books-1835753_150.jpg",
      description: "Partenariat avec le club d'innovation littéraire et artistique, sur le thème 'خير جليس في الأنام كتاب'",
      competencies: ["Gestion d'événement", "Partenariat", "Communication"],
      impact: "Plus de 1000 visiteurs et 50 exposants"
    },
    {
      id: 5,
      year: "2022",
      date: "30 décembre 2022",
      title: "Organisation d'activités au lycée التأهيلي ابن ماجة",
      type: "Éducatif",
      image: "https://pixabay.com/get/g2782840_640.jpg",
      description: "Activités incluant lecture, concours 'كتاب قرأته', présentation de poèmes et activités culturelles",
      competencies: ["Animation pédagogique", "Organisation de concours", "Expression artistique"],
      impact: "Plus de 100 élèves participants aux activités culturelles"
    },
    {
      id: 6,
      year: "2022-2025",
      date: "2022-2025",
      title: "Organisation de l'activité culturelle La Poésie en Fête (4 éditions)",
      type: "Culturel",
      image: "https://pixabay.com/get/g2782840_640.jpg",
      description: "Organisation annuelle sous la coordination de Mme Fertahi Yassamin, promotion de la poésie francophone et arabe",
      competencies: ["Animation culturelle", "Coordination pédagogique", "Expression artistique"],
      impact: "200+ participants sur 4 éditions, découverte de nouveaux talents"
    },
    {
      id: 7,
      year: "2022-2024",
      date: "2022-2024",
      title: "Présidente du Club de Lecture et de Créativité – ESEF Agadir",
      type: "Leadership",
      image: "https://cdn.pixabay.com/photo/2016/11/29/12/50/bookcases-1869616_150.jpg",
      description: "Direction et coordination de toutes les activités du club, développement de programmes innovants",
      competencies: ["Leadership", "Gestion d'équipe", "Planification stratégique"],
      impact: "Augmentation de 150% de la participation aux activités"
    },
    
    // 2023
    {
      id: 8,
      year: "2023",
      date: "28 décembre 2023",
      title: "Représentation de la filière L.E. français lors du partage d'expérience",
      type: "Représentation",
      image: "https://pixabay.com/get/g123395edf55f34440638bfa3e12f5a75aaeee648f6f2696ea7d2b0e8f3a57ed132f71498386574a1513497a39a06af5cd68fa0aaa7c7b7a667ebef1b260f9f53_640.jpg",
      description: "Organisation et représentation de la filière L.E. français lors du partage d'expérience du stage d'immersion en milieu éducatif",
      competencies: ["Communication publique", "Synthèse d'expérience", "Représentation institutionnelle"],
      impact: "Inspiration pour 100+ futurs enseignants"
    },
    {
      id: 9,
      year: "2023",
      date: "23-24 juin 2023",
      title: "Encadrement d'ateliers d'orientation",
      type: "Formation",
      image: "https://pixabay.com/get/g4514505_640.jpg",
      description: "Encadrement de deux ateliers dans le cadre des journées d'orientation, en partenariat avec le lycée التأهيلي أولوز, pour la préparation aux concours des écoles et instituts supérieurs",
      competencies: ["Encadrement pédagogique", "Orientation académique", "Préparation aux concours"],
      impact: "50+ élèves orientés vers les études supérieures"
    },
    {
      id: 10,
      year: "2023-2025",
      date: "2023-2025",
      title: "Fondation du projet Reader ESEFA : lecture hebdomadaire",
      type: "Projet",
      image: "https://cdn.pixabay.com/photo/2018/07/11/16/53/book-3531412_150.jpg",
      description: "Fondation du projet Reader ESEFA : lecture hebdomadaire pendant trois années",
      competencies: ["Développement de projet", "Animation pédagogique", "Suivi longitudinal"],
      impact: "Amélioration significative des compétences de lecture des participants"
    },
    {
      id: 11,
      year: "2023",
      date: "2023",
      title: "Organisation du concours Tahadi Alqira2 – تحدي القراءة – ESEFA",
      type: "Concours",
      image: "https://cdn.pixabay.com/photo/2021/01/21/15/54/books-5937716_150.jpg",
      description: "Organisation du concours de lecture Tahadi Alqira2 pour promouvoir la lecture en arabe",
      competencies: ["Organisation de concours", "Promotion de la lecture", "Animation culturelle"],
      impact: "Plus de 80 participants au concours de lecture"
    },

    // 2024
    {
      id: 12,
      year: "2024",
      date: "Juillet 2024",
      title: "Organisation de l'atelier الخط العربي",
      type: "Atelier",
      image: "https://pixabay.com/get/g2bda4193b5a88efafe24dec8ad7de5bd63bdfae1fa695423a1dc9a3851035512186456857d9c1afca1ae4174dbd640ee2613c69d0a79d2639ad8a99bfd9fc6b2_640.jpg",
      description: "Organisation d'un atelier de calligraphie arabe pour promouvoir l'art traditionnel",
      competencies: ["Organisation d'ateliers", "Promotion de l'art", "Animation culturelle"],
      impact: "25+ participants initiés à la calligraphie arabe"
    },
    {
      id: 13,
      year: "2024",
      date: "12 mai 2024",
      title: "Organisation du défi lecture أقنعنا بكتابك المفضل",
      type: "Concours",
      image: "https://cdn.pixabay.com/photo/2021/01/21/15/54/books-5937716_150.jpg",
      description: "Organisation du défi lecture pour les enfants de l'association طيبة pour l'orphelinat, avec participation de plus de 25 élèves",
      competencies: ["Organisation de concours", "Animation jeunesse", "Évaluation pédagogique"],
      impact: "Développement de l'expression orale chez 25+ enfants"
    },
    {
      id: 14,
      year: "2024",
      date: "Juin 2024",
      title: "Organisation de l'action sociale Caravane Humanitaire à Mskina",
      type: "Humanitaire",
      image: "https://pixabay.com/get/gf374c7b2c8e1d71638487ffbbec9b64e77c37791dde8b9229ef9b0be257eee29662c259b4d8a5acc7f0ec2701a8bd5fe00ec820d2cbfbb48fbf1af246cb5823a_640.jpg",
      description: "Organisation de l'action sociale Caravane Humanitaire à l'école Mskina Unit2 Takouite, commune Imounsis",
      competencies: ["Action sociale", "Organisation humanitaire", "Coordination locale"],
      impact: "40+ enfants bénéficiaires de l'action sociale"
    },
    {
      id: 15,
      year: "2024",
      date: "2024",
      title: "Organisation du concours oral d'admission – ESEF Agadir",
      type: "Organisation",
      image: "https://pixabay.com/get/g123395edf55f34440638bfa3e12f5a75aaeee648f6f2696ea7d2b0e8f3a57ed132f71498386574a1513497a39a06af5cd68fa0aaa7c7b7a667ebef1b260f9f53_640.jpg",
      description: "Participation à l'organisation du concours oral d'admission à l'ESEF Agadir",
      competencies: ["Organisation administrative", "Évaluation académique", "Coordination institutionnelle"],
      impact: "Contribution au processus d'admission de centaines de candidats"
    },
    {
      id: 16,
      year: "2024",
      date: "2024",
      title: "Comité d'organisation du colloque international C2IP – ESEF Agadir",
      type: "Événementiel",
      image: "https://pixabay.com/get/gbd39818c203e8409b14bfcbb98c2a1ad32b89b9eff1f98a208f0a09fb4c00fa44e0272c05c0a60db5eebc7ffbeae9583defb789edacb3d02d3137023b7b08e9b_640.jpg",
      description: "Participation au comité d'organisation du colloque international C2IP à l'ESEF Agadir",
      competencies: ["Organisation d'événements", "Coordination internationale", "Logistique"],
      impact: "Accueil de chercheurs internationaux et promotion de la recherche"
    },
    {
      id: 17,
      year: "2024",
      date: "2024",
      title: "Représentation de la filière française et sorties pédagogiques",
      type: "Représentation",
      image: "https://pixabay.com/get/g123395edf55f34440638bfa3e12f5a75aaeee648f6f2696ea7d2b0e8f3a57ed132f71498386574a1513497a39a06af5cd68fa0aaa7c7b7a667ebef1b260f9f53_640.jpg",
      description: "Représentation de la filière française lors du partage d'expérience du stage d'immersion et participation aux sorties pédagogiques",
      competencies: ["Représentation institutionnelle", "Coordination pédagogique", "Communication"],
      impact: "Promotion de la filière française auprès des étudiants"
    },
    {
      id: 18,
      year: "2024",
      date: "2024",
      title: "Assesseur du club des droits de l'homme et de la citoyenneté",
      type: "Engagement",
      image: "https://pixabay.com/get/g4514505_640.jpg",
      description: "Assesseur du club des droits de l'homme et de la citoyenneté – 2024",
      competencies: ["Engagement citoyen", "Droits de l'homme", "Sensibilisation"],
      impact: "Sensibilisation aux droits de l'homme et à la citoyenneté"
    },
    {
      id: 19,
      year: "2024",
      date: "29 octobre 2024",
      title: "Participation à la réunion avec l'ANEQAQ",
      type: "Institutionnel",
      image: "https://pixabay.com/get/g4514505_640.jpg",
      description: "Participation à la réunion organisée avec l'ANEQAQ (Agence Nationale d'Évaluation et d'Assurance de la Qualité de l'Enseignement Supérieur) en tant que présidente du club de lecture et créativité",
      competencies: ["Représentation institutionnelle", "Évaluation qualité", "Communication officielle"],
      impact: "Contribution à l'amélioration des standards qualité"
    },
    {
      id: 20,
      year: "2024-2025",
      date: "2024-2025",
      title: "Responsable média du club Lecture et Créativité",
      type: "Communication",
      image: "https://pixabay.com/get/gbd39818c203e8409b14bfcbb98c2a1ad32b89b9eff1f98a208f0a09fb4c00fa44e0272c05c0a60db5eebc7ffbeae9583defb789edacb3d02d3137023b7b08e9b_640.jpg",
      description: "Responsable média du club Lecture et Créativité pour la promotion des activités",
      competencies: ["Communication digitale", "Gestion des médias", "Promotion"],
      impact: "Augmentation de la visibilité des activités du club"
    },

    // 2025
    {
      id: 21,
      year: "2025",
      date: "Mars 2025",
      title: "Comité d'organisation de la Caravane Humanitaire à Al Kherba",
      type: "Humanitaire",
      image: "https://pixabay.com/get/gf374c7b2c8e1d71638487ffbbec9b64e77c37791dde8b9229ef9b0be257eee29662c259b4d8a5acc7f0ec2701a8bd5fe00ec820d2cbfbb48fbf1af246cb5823a_640.jpg",
      description: "Comité d'organisation de la Caravane Humanitaire à l'école Al Kherba, Douar Oulad Mimoun, Chouka, Aït Baha",
      competencies: ["Organisation humanitaire", "Coordination locale", "Action sociale"],
      impact: "Soutien éducatif dans les zones rurales"
    },
    {
      id: 22,
      year: "2025",
      date: "Avril 2025",
      title: "Création de la page web Lugha Academy",
      type: "Technique",
      image: "https://pixabay.com/get/gbd39818c203e8409b14bfcbb98c2a1ad32b89b9eff1f98a208f0a09fb4c00fa44e0272c05c0a60db5eebc7ffbeae9583defb789edacb3d02d3137023b7b08e9b_640.jpg",
      description: "Création de la page web Lugha Academy pour l'apprentissage de la langue arabe pour les non-natifs",
      competencies: ["Développement web", "Pédagogie numérique", "Enseignement des langues"],
      impact: "Plateforme d'apprentissage accessible aux non-arabophones"
    },
    {
      id: 23,
      year: "2025",
      date: "Juin 2025",
      title: "Création de la page web أكاديمية الحفظ المكين",
      type: "Technique",
      image: "https://pixabay.com/get/g50be1cea4f8b5eb90e51ea5beffc9d34d04b494eb567970a4f4a16ecdcc5f5f340f3bc2cbfba4a60e0f3fe712664fe59a2cae0725e7f5489e181f854a9c72c14_640.jpg",
      description: "Création de la page web أكاديمية الحفظ المكين pour l'apprentissage et la mémorisation du Coran",
      competencies: ["Développement web", "Pédagogie religieuse", "Technologies éducatives"],
      impact: "Plateforme numérique pour la mémorisation coranique"
    },
    {
      id: 24,
      year: "2025",
      date: "2025",
      title: "Organisation de la deuxième édition de la Caravane Humanitaire 'الطفل القارئ'",
      type: "Humanitaire",
      image: "https://pixabay.com/get/gf374c7b2c8e1d71638487ffbbec9b64e77c37791dde8b9229ef9b0be257eee29662c259b4d8a5acc7f0ec2701a8bd5fe00ec820d2cbfbb48fbf1af246cb5823a_640.jpg",
      description: "Organisation de la deuxième édition de la Caravane Humanitaire 'الطفل القارئ' à l'école primaire Adrar",
      competencies: ["Organisation humanitaire", "Promotion de la lecture", "Action sociale"],
      impact: "Extension du programme de lecture dans les écoles rurales"
    },
    {
      id: 25,
      year: "2025",
      date: "2025",
      title: "Organisation continue du projet Reader ESEFA",
      type: "Projet",
      image: "https://cdn.pixabay.com/photo/2018/07/11/16/53/book-3531412_150.jpg",
      description: "Organisation continue du projet Reader ESEFA (2023-2025) avec suivi des résultats",
      competencies: ["Gestion de projet", "Suivi et évaluation", "Animation pédagogique"],
      impact: "Projet sur 3 ans avec impact mesurable sur la lecture"
    },
    {
      id: 26,
      year: "2025",
      date: "2025",
      title: "Organisation de la cérémonie de remise des diplômes Master TIEP",
      type: "Événementiel",
      image: "https://pixabay.com/get/g123395edf55f34440638bfa3e12f5a75aaeee648f6f2696ea7d2b0e8f3a57ed132f71498386574a1513497a39a06af5cd68fa0aaa7c7b7a667ebef1b260f9f53_640.jpg",
      description: "Organisation de la cérémonie de remise des diplômes Master TIEP, 2ème promotion (2023-2025)",
      competencies: ["Organisation d'événements", "Coordination institutionnelle", "Protocole"],
      impact: "Célébration de la réussite de la 2ème promotion TIEP"
    },
    {
      id: 27,
      year: "2025",
      date: "2025",
      title: "Création de la page web Edu Ally",
      type: "Technique",
      image: "https://pixabay.com/get/g4514505_640.jpg",
      description: "Création de la page web Edu Ally, site complet pour soutenir l'apprentissage des enfants avec troubles des apprentissages",
      competencies: ["Développement web", "Pédagogie spécialisée", "Technologies d'assistance"],
      impact: "Plateforme d'aide pour enfants avec besoins éducatifs particuliers"
    }
  ];

  const yearGroups = activities.reduce((groups, activity) => {
    const year = activity.year;
    if (!groups[year]) groups[year] = [];
    groups[year].push(activity);
    return groups;
  }, {});

  const getTypeColor = (type) => {
    const colors = {
      "Fondation": "from-blue-500 to-cyan-500",
      "Technique": "from-green-500 to-emerald-500",
      "Humanitaire": "from-red-500 to-pink-500",
      "Événementiel": "from-purple-500 to-violet-500",
      "Culturel": "from-orange-500 to-amber-500",
      "Leadership": "from-indigo-500 to-blue-500",
      "Représentation": "from-teal-500 to-cyan-500",
      "Projet": "from-rose-500 to-pink-500",
      "Concours": "from-yellow-500 to-orange-500",
      "Institutionnel": "from-gray-500 to-slate-500",
      "Éducatif": "from-emerald-500 to-green-500",
      "Formation": "from-violet-500 to-purple-500",
      "Atelier": "from-amber-500 to-yellow-500",
      "Organisation": "from-cyan-500 to-blue-500",
      "Engagement": "from-pink-500 to-red-500",
      "Communication": "from-lime-500 to-green-500"
    };
    return colors[type] || "from-gray-500 to-slate-500";
  };

  const ActivityModal = ({ activity, onClose }) => (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/70 flex items-center justify-center p-4 z-50"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        className="bg-white/10 backdrop-blur-md rounded-3xl p-8 max-w-2xl w-full border border-white/20 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-start mb-6">
          <div className="flex items-center gap-4">
            <div className={`w-12 h-12 bg-gradient-to-br ${getTypeColor(activity.type)} rounded-full flex items-center justify-center`}>
              <BookOpen size={24} className="text-white" />
            </div>
            <div>
              <span className="text-sm text-white/60">{activity.date}</span>
              <h3 className="text-xl font-bold text-white">{activity.title}</h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-white/60 hover:text-white p-2"
          >
            <X size={24} />
          </button>
        </div>

        <div className="mb-6">
          <img
            src={activity.image}
            alt={activity.title}
            className="w-full h-48 object-cover rounded-xl mb-4"
          />
          <p className="text-white/90 leading-relaxed mb-4">
            {activity.description}
          </p>
          <p className="text-blue-200 italic">
            Impact: {activity.impact}
          </p>
        </div>

        <div>
          <h4 className="text-lg font-semibold text-white mb-3">Compétences développées :</h4>
          <div className="flex flex-wrap gap-2">
            {activity.competencies.map((comp, index) => (
              <span
                key={index}
                className={`px-3 py-1 bg-gradient-to-r ${getTypeColor(activity.type)} rounded-full text-sm text-white font-medium`}
              >
                {comp}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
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
          <h1 className="text-5xl font-bold text-white mb-6">Activités Para-universitaires & Associatives</h1>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-purple-400 mx-auto mb-8"></div>
          <p className="text-xl text-white/80 max-w-4xl mx-auto leading-relaxed">
            Plus de 27 projets et initiatives menés depuis 2022, témoignant d'un engagement constant 
            pour l'éducation, la culture et l'action sociale
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="space-y-16">
          {Object.entries(yearGroups).reverse().map(([year, yearActivities]) => (
            <motion.div
              key={year}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              {/* Year Header */}
              <div className="text-center mb-12">
                <motion.h2
                  whileHover={{ scale: 1.1 }}
                  className="text-4xl font-bold text-white bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent inline-block"
                >
                  {year}
                </motion.h2>
              </div>

              {/* Activities Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {yearActivities.map((activity, index) => (
                  <motion.div
                    key={activity.id}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    whileHover={{ 
                      scale: 1.05, 
                      rotateY: 5,
                      boxShadow: "0 25px 50px rgba(0,0,0,0.3)"
                    }}
                    className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 cursor-pointer group relative overflow-hidden"
                    onClick={() => setSelectedActivity(activity)}
                  >
                    {/* Background gradient */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${getTypeColor(activity.type)} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
                    
                    {/* Content */}
                    <div className="relative z-10">
                      <div className="flex items-center justify-between mb-4">
                        <span className={`px-3 py-1 bg-gradient-to-r ${getTypeColor(activity.type)} rounded-full text-xs text-white font-medium`}>
                          {activity.type}
                        </span>
                        <div className="flex items-center text-white/60 text-sm">
                          <Calendar size={14} className="mr-1" />
                          {activity.date.split(' ').slice(0, 2).join(' ')}
                        </div>
                      </div>

                      <div className="mb-4">
                        <img
                          src={activity.image}
                          alt={activity.title}
                          className="w-full h-32 object-cover rounded-lg"
                        />
                      </div>

                      <h3 className="text-lg font-bold text-white mb-3 leading-tight group-hover:text-blue-200 transition-colors">
                        {activity.title}
                      </h3>

                      <p className="text-white/70 text-sm mb-4 line-clamp-2">
                        {activity.description}
                      </p>

                      <div className="flex items-center justify-between">
                        <div className="flex flex-wrap gap-1">
                          {activity.competencies.slice(0, 2).map((comp, idx) => (
                            <span
                              key={idx}
                              className="px-2 py-1 bg-white/10 rounded text-xs text-white/80"
                            >
                              {comp}
                            </span>
                          ))}
                          {activity.competencies.length > 2 && (
                            <span className="px-2 py-1 bg-white/10 rounded text-xs text-white/80">
                              +{activity.competencies.length - 2}
                            </span>
                          )}
                        </div>
                        <ChevronRight size={20} className="text-white/60 group-hover:text-white group-hover:translate-x-1 transition-all" />
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Updated Stats */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-20 bg-gradient-to-br from-indigo-600/20 to-purple-600/20 backdrop-blur-md rounded-3xl p-8 border border-white/20"
        >
          <h2 className="text-3xl font-bold text-white text-center mb-8">Impact Global</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-400 mb-2">27+</div>
              <div className="text-white/80">Projets menés</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-purple-400 mb-2">4</div>
              <div className="text-white/80">Années d'engagement</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-green-400 mb-2">1000+</div>
              <div className="text-white/80">Personnes impactées</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-orange-400 mb-2">15</div>
              <div className="text-white/80">Types d'activités</div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Modal */}
      {selectedActivity && (
        <ActivityModal
          activity={selectedActivity}
          onClose={() => setSelectedActivity(null)}
        />
      )}
    </div>
  );
};

export default Activities;