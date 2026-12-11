import { motion, MotionConfig } from 'framer-motion';
import './index.css';
import './App.css';
import { ThemeProvider } from './contexts/ThemeContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import AcademicProgression from './components/AcademicProgression';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollProgress from './components/ScrollProgress';
import ScrollToTop from './components/ScrollToTop';
import UIEffects from './components/UIEffects';

function App() {
  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
      <div className="portfolio-app">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, ease: [0.28, 0.11, 0.32, 1] }}
          className="app-main-wrapper"
        >
          <ScrollProgress />
          <UIEffects />
          <Navbar />

          <main>
            <Hero />
            <About />
            <AcademicProgression />
            <Projects />
            <Skills />
            <Achievements />
            <Contact />
          </main>

          <Footer />
          <ScrollToTop />
        </motion.div>
      </div>
      </MotionConfig>
    </ThemeProvider>
  );
}

export default App;
