import { Award } from 'lucide-react';

const achievements = [
  '4 years of experience in the English teaching field',
  'Qualified UGC NET for PhD in English Literature and Studies in July 2024, December 2024, and June 2025',
  'Secured seat for Masters in English in Central University of Punjab in 2023',
  'Selected for the Gandhi Fellowship 2023 program by Piramal Foundation',
  'Participated and presented paper in International Conference on Marginality and Sustainable Development Goals in Contemporary World Literature, hosted by Amity University, Chhattisgarh',
  'Participated and presented paper in IDE-funded International Conference on Displacement, organized by the Department of English, University of Hyderabad',
  'Selected for paper presentation at BHU for National Seminar on Gender-Specific Lingo: Identity, Culture and Communication',
  'Secured a seat for BA (Hons.) in English at Delhi University',
  'Qualified NEET, KEAM, ICAR in 2021'
];

export default function Achievements() {
  return (
    <section id="achievements" className="py-20 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-3 mb-12">
          <Award className="text-slate-700" size={32} />
          <h2 className="text-4xl font-bold text-slate-800">Achievements</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {achievements.map((achievement, index) => (
            <div key={index} className="flex items-start gap-3 bg-slate-50 rounded-lg p-4 border border-slate-200">
              <div className="w-2 h-2 bg-slate-700 rounded-full mt-2 flex-shrink-0"></div>
              <p className="text-slate-700 leading-relaxed">{achievement}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}