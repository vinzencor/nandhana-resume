import { GraduationCap, Award } from 'lucide-react';

const education = [
  {
    degree: 'Masters in English',
    institution: 'Central University of Punjab',
    location: 'Bathinda, India',
    period: 'Jan 2023 — Dec 2025'
  },
  {
    degree: 'B.A Hons. in English',
    institution: 'University of Delhi',
    location: 'Delhi, India',
    period: 'Jan 2020 — Dec 2023'
  }
];

const certifications = [
  {
    title: 'Global Diplomacy - Diplomacy in the Modern World',
    issuer: 'Coursera | University of London',
    date: 'Aug 2025'
  },
  {
    title: 'Introduction To Psychology',
    issuer: 'Coursera | Yale University',
    date: 'Jul 2025'
  },
  {
    title: 'Certificate for the Admission of Ph.D',
    issuer: 'University Grants Commission (UGC)',
    date: 'Mar 2025'
  },
  {
    title: 'Certificate for Admission of Ph.D',
    issuer: 'University Grants Commission (UGC)',
    date: 'Dec 2024'
  },
  {
    title: 'Student Psychology',
    issuer: 'NITTTR Chennai',
    date: 'May 2024'
  }
];

export default function Education() {
  return (
    <section id="education" className="py-20 px-6 bg-slate-50">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-3 mb-12">
          <GraduationCap className="text-slate-700" size={32} />
          <h2 className="text-4xl font-bold text-slate-800">Education</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {education.map((edu, index) => (
            <div key={index} className="bg-white rounded-xl p-6 border border-slate-200 hover:shadow-lg transition">
              <h3 className="text-xl font-bold text-slate-800 mb-2">{edu.degree}</h3>
              <p className="text-slate-700 font-medium mb-1">{edu.institution}</p>
              <p className="text-slate-600 text-sm mb-2">{edu.location}</p>
              <p className="text-slate-600 text-sm">{edu.period}</p>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-3 mb-8">
          <Award className="text-slate-700" size={28} />
          <h3 className="text-3xl font-bold text-slate-800">Certifications</h3>
        </div>

        <div className="space-y-4">
          {certifications.map((cert, index) => (
            <div key={index} className="bg-white rounded-lg p-5 border border-slate-200">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                <div>
                  <h4 className="font-bold text-slate-800 mb-1">{cert.title}</h4>
                  <p className="text-slate-600 text-sm">{cert.issuer}</p>
                </div>
                <span className="text-slate-600 text-sm mt-2 md:mt-0">{cert.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}