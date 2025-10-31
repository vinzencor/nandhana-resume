import { Mail, Phone, Linkedin, Award, Briefcase, GraduationCap, FileText, Target } from 'lucide-react';
import Hero from './components/Hero';
import Experience from './components/Experience';
import Education from './components/Education';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Achievements from './components/Achievements';
import Contact from './components/Contact';

function App() {
  return (
    <div className="min-h-screen bg-slate-50">
      <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-sm shadow-sm z-50">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-bold text-slate-800">Nandhana Suresh K</h1>
            <div className="hidden md:flex gap-8">
              <a href="#about" className="text-slate-600 hover:text-slate-900 transition">About</a>
              <a href="#experience" className="text-slate-600 hover:text-slate-900 transition">Experience</a>
              <a href="#education" className="text-slate-600 hover:text-slate-900 transition">Education</a>
              <a href="#projects" className="text-slate-600 hover:text-slate-900 transition">Projects</a>
              <a href="#contact" className="text-slate-600 hover:text-slate-900 transition">Contact</a>
            </div>
          </div>
        </div>
      </nav>

      <Hero />
      <Experience />
      <Education />
      <Skills />
      <Projects />
      <Achievements />
      <Contact />

      <footer className="bg-slate-900 text-slate-400 py-8">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p>&copy; 2025 Nandhana Suresh K. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
