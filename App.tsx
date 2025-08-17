import { motion } from 'framer-motion';
import Header from './components/Header';
import Background3D from './components/Background3D';
import Home from './pages/Home';
import Profile from './pages/Profile';
import Education from './pages/Education';
import Activities from './pages/Activities';
import TechnicalExperience from './pages/TechnicalExperience';
import Skills from './pages/Skills';
import Contact from './pages/Contact';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 relative">
      <Background3D />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <Header />
        
        {/* Page unique avec toutes les sections */}
        <main>
          <section id="accueil">
            <Home />
          </section>
          
          <section id="profil">
            <Profile />
          </section>
          
          <section id="education">
            <Education />
          </section>
          
          <section id="activites">
            <Activities />
          </section>
          
          <section id="experience-technique">
            <TechnicalExperience />
          </section>
          
          <section id="competences">
            <Skills />
          </section>
          
          <section id="contact">
            <Contact />
          </section>
        </main>
      </motion.div>
    </div>
  );
}

export default App;