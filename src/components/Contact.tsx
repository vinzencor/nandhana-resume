import { Mail, Phone, Linkedin } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-20 px-6 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl font-bold text-white mb-4">Get In Touch</h2>
        <p className="text-slate-300 mb-12 text-lg">
          Open to opportunities in content writing, academic research, and English teaching
        </p>

        <div className="grid md:grid-cols-3 gap-6">
          <a href="tel:+917902388616" className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6 hover:bg-white/20 transition">
            <Phone className="mx-auto mb-3 text-slate-300" size={32} />
            <p className="text-white font-medium">Phone</p>
            <p className="text-slate-300 text-sm mt-1">+91 7902388616</p>
          </a>

          <a href="mailto:nandhanasureshk@gmail.com" className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6 hover:bg-white/20 transition">
            <Mail className="mx-auto mb-3 text-slate-300" size={32} />
            <p className="text-white font-medium">Email</p>
            <p className="text-slate-300 text-sm mt-1">nandhanasureshk@gmail.com</p>
          </a>

          <a href="https://linkedin.com/in/nandhanasureshk" target="_blank" rel="noopener noreferrer" className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6 hover:bg-white/20 transition">
            <Linkedin className="mx-auto mb-3 text-slate-300" size={32} />
            <p className="text-white font-medium">LinkedIn</p>
            <p className="text-slate-300 text-sm mt-1">Connect with me</p>
          </a>
        </div>
      </div>
    </section>
  );
}