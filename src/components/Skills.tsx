import { Target } from 'lucide-react';

const skillCategories = [
  {
    category: 'Language Proficiency',
    skills: ['English (Spoken & Written)', 'Malayalam (Spoken & Written)', 'Tamil (Spoken)', 'Hindi (Spoken & Written)']
  },
  {
    category: 'Writing Skills',
    skills: ['Creative Writing', 'Content Writing', 'Blogging']
  },
  {
    category: 'Technical Skills',
    skills: ['MS-Office', 'MS-Excel', 'PowerPoint', 'Google Sheets']
  },
  {
    category: 'Teaching Skills',
    skills: ['English Teaching', 'Student Psychology', 'Curriculum Development']
  },
  {
    category: 'Content & Editorial Skills',
    skills: [
      'Bibliographic Data Curation',
      'Academic Research & Reference Management',
      'Proofreading & Content Editing',
      'Academic Writing & Formatting (APA, MLA, Chicago)',
      'Publishing Standards & Editorial Guidelines'
    ]
  }
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-3 mb-12">
          <Target className="text-slate-700" size={32} />
          <h2 className="text-4xl font-bold text-slate-800">Skills</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, index) => (
            <div key={index} className="bg-slate-50 rounded-xl p-6 border border-slate-200">
              <h3 className="text-xl font-bold text-slate-800 mb-4">{category.category}</h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, idx) => (
                  <span key={idx} className="px-4 py-2 bg-white rounded-lg text-slate-700 text-sm border border-slate-200">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}