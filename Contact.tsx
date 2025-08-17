import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, MessageCircle, Calendar, ExternalLink } from 'lucide-react';
import ContactForm from '../components/ContactForm';

const Contact = () => {
  const contactInfo = [
    {
      icon: <Mail size={24} />,
      title: "Email",
      value: "milouda.benhamou21@gmail.com",
      link: "mailto:milouda.benhamou21@gmail.com",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: <Phone size={24} />,
      title: "Téléphone",
      value: "0767381689",
      link: "tel:0767381689",
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: <MapPin size={24} />,
      title: "Adresse",
      value: "Tabarin, Decheira, Inzegane, Agadir – Maroc",
      link: "https://maps.google.com/?q=Tabarin,Decheira,Inzegane,Agadir,Morocco",
      color: "from-purple-500 to-violet-500"
    },
    {
      icon: <ExternalLink size={24} />,
      title: "LinkedIn",
      value: "linkedin.com/in/milouda-b-6046242a2",
      link: "https://linkedin.com/in/milouda-b-6046242a2",
      color: "from-blue-600 to-blue-800"
    }
  ];

  const readingInterests = [
    {
      title: "Intelligence artificielle et éducation",
      description: "Exploration des applications de l'IA dans les processus d'apprentissage",
      image: "https://pixabay.com/get/g27a4f8b7fc3fbb1631c13edc1583d588767b565672419eb1453ea48e721d6578f3fe9c0f51d0ec04cf6b2464df8f7f62255dad044ba3db2b70da87bc72b5b615_1280.jpg",
      color: "from-blue-500 to-purple-600"
    },
    {
      title: "Didactique du français langue étrangère",
      description: "Méthodes d'enseignement du français pour non-natifs",
      image: "https://pixabay.com/get/g2bda4193b5a88efafe24dec8ad7de5bd63bdfae1fa695423a1dc9a3851035512186456857d9c1afca1ae4174dbd640ee2613c69d0a79d2639ad8a99bfd9fc6b2_640.jpg",
      color: "from-green-500 to-blue-600"
    },
    {
      title: "Innovation pédagogique et numérique",
      description: "Nouvelles approches d'enseignement intégrant les technologies",
      image: "https://pixabay.com/get/gbd39818c203e8409b14bfcbb98c2a1ad32b89b9eff1f98a208f0a09fb4c00fa44e0272c05c0a60db5eebc7ffbeae9583defb789edacb3d02d3137023b7b08e9b_640.jpg",
      color: "from-orange-500 to-red-600"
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
          <h1 className="text-5xl font-bold text-white mb-6">Contact</h1>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-purple-400 mx-auto mb-8"></div>
          <p className="text-xl text-white/80 max-w-3xl mx-auto leading-relaxed">
            N'hésitez pas à me contacter pour discuter de projets de collaboration, 
            d'opportunités académiques ou simplement pour échanger sur nos intérêts communs
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h2 className="text-3xl font-bold text-white mb-8">Informations de Contact</h2>
            
            <div className="space-y-6">
              {contactInfo.map((contact, index) => (
                <motion.a
                  key={index}
                  href={contact.link}
                  target={contact.link.startsWith('http') ? '_blank' : '_self'}
                  rel={contact.link.startsWith('http') ? 'noopener noreferrer' : ''}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                  whileHover={{ 
                    scale: 1.02,
                    boxShadow: "0 20px 40px rgba(0,0,0,0.3)"
                  }}
                  className="flex items-center gap-4 p-6 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 hover:bg-white/20 transition-all group"
                >
                  <div className={`w-12 h-12 bg-gradient-to-br ${contact.color} rounded-full flex items-center justify-center group-hover:scale-110 transition-transform`}>
                    {contact.icon}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-1">{contact.title}</h3>
                    <p className="text-white/80">{contact.value}</p>
                  </div>
                </motion.a>
              ))}
            </div>

            {/* Personal Info */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="mt-8 p-6 bg-gradient-to-br from-indigo-600/20 to-purple-600/20 backdrop-blur-md rounded-2xl border border-white/20"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-rose-600 rounded-full flex items-center justify-center">
                  <Calendar size={24} className="text-white" />
                </div>
                <h3 className="text-lg font-semibold text-white">Informations personnelles</h3>
              </div>
              <p className="text-white/80">
                <strong>Date de naissance :</strong> 01/10/2002<br />
                <strong>Statut :</strong> Célibataire<br />
                <strong>Nationalité :</strong> Marocaine
              </p>
            </motion.div>
          </motion.div>

          {/* Reading Interests & Inspirations */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <h2 className="text-3xl font-bold text-white mb-8">Lectures et Inspirations</h2>
            
            <div className="space-y-6">
              {readingInterests.map((interest, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                  whileHover={{ 
                    scale: 1.02,
                    rotateY: 2,
                    boxShadow: "0 25px 50px rgba(0,0,0,0.3)"
                  }}
                  className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 relative overflow-hidden group"
                >
                  {/* Background gradient */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${interest.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
                  
                  {/* Content */}
                  <div className="relative z-10 flex gap-4">
                    <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0">
                      <img
                        src={interest.image}
                        alt={interest.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white mb-2">{interest.title}</h3>
                      <p className="text-white/80 text-sm leading-relaxed">
                        {interest.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Contact Form */}
            <ContactForm />
          </motion.div>
        </div>

        {/* Footer Quote */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-20 text-center"
        >
          <div className="bg-gradient-to-br from-indigo-600/20 to-purple-600/20 backdrop-blur-md rounded-3xl p-12 border border-white/20">
            <blockquote className="text-2xl md:text-3xl font-light text-white/90 italic mb-6">
              "Innover pour éduquer, éduquer pour innover"
            </blockquote>
            <p className="text-white/60">
              — Milouda BENHAMOU, Jeune chercheuse en sciences de l'éducation
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Contact;