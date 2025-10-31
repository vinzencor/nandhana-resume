import { Mail, Phone, Linkedin } from 'lucide-react';

export default function Hero() {
  return (
    <section id="about" className="pt-32 pb-20 px-6 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
            Nandhana Suresh K
          </h1>
          <p className="text-xl text-slate-300 mb-8">
            English Literature Scholar & Content Professional
          </p>
          <div className="flex flex-wrap justify-center gap-6 text-slate-300">
            <a href="tel:+917902388616" className="flex items-center gap-2 hover:text-white transition">
              <Phone size={20} />
              <span>+91 7902388616</span>
            </a>
            <a href="mailto:nandhanasureshk@gmail.com" className="flex items-center gap-2 hover:text-white transition">
              <Mail size={20} />
              <span>nandhanasureshk@gmail.com</span>
            </a>
            <a href="https://linkedin.com/in/nandhanasureshk" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-white transition">
              <Linkedin size={20} />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>

        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 md:p-12 border border-white/20">
          <h2 className="text-2xl font-bold text-white mb-4">Professional Summary</h2>
          <p className="text-slate-200 leading-relaxed">
            Meticulous and proactive professional with a master's degree in English Literature, bringing strong skills in curating and analyzing bibliographic content. Experienced in processing dissertations and theses with accuracy, following editorial standards, and maintaining high-quality metrics. Excellent command of English, strong communication, and fast, precise typing skills. Known for attention to detail, efficiency in repetitive tasks, and ability to thrive in collaborative, multicultural teams.
          </p>
        </div>
      </div>
    </section>
  );
}