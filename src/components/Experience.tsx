import { Briefcase } from 'lucide-react';

const experiences = [
  {
    title: 'Content Writer',
    company: 'E Craftz Infoslutions',
    location: 'Kozhikode, India',
    period: 'Aug 2025 — Present'
  },
  {
    title: 'Faculty',
    company: 'English Disha',
    location: 'Kerala, India',
    period: 'Sep 2024 — Jun 2025'
  },
  {
    title: 'Graduate Researcher',
    company: 'Central University of Punjab',
    location: 'Bathinda, India',
    period: 'Aug 2024 — Jun 2025'
  },
  {
    title: 'Editorial Coordinator',
    company: 'Booklands',
    location: 'Delhi, India',
    period: 'Dec 2022 — Dec 2023'
  },
  {
    title: 'Content Writer',
    company: 'Illuminer',
    location: 'Delhi, India',
    period: 'Jan 2022 — Sep 2022'
  },
  {
    title: 'Tutor',
    company: 'Tution Inn',
    location: 'Remote',
    period: 'Mar 2022 — Dec 2024'
  },
  {
    title: 'Content Writer',
    company: 'Evepaper',
    location: 'Remote',
    period: 'Mar 2021 — Mar 2022'
  },
  {
    title: 'Educator',
    company: 'Myra',
    location: 'Remote',
    period: 'Mar 2021 — Mar 2024'
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-20 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-3 mb-12">
          <Briefcase className="text-slate-700" size={32} />
          <h2 className="text-4xl font-bold text-slate-800">Work Experience</h2>
        </div>

        <div className="space-y-6">
          {experiences.map((exp, index) => (
            <div key={index} className="bg-slate-50 rounded-xl p-6 border border-slate-200 hover:border-slate-300 transition">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                <h3 className="text-xl font-bold text-slate-800">{exp.title}</h3>
                <span className="text-slate-600 text-sm md:text-base">{exp.period}</span>
              </div>
              <p className="text-slate-700 font-medium">{exp.company}</p>
              <p className="text-slate-600">{exp.location}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}