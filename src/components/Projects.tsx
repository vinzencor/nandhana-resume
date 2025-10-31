import { FileText } from 'lucide-react';

const projects = [
  {
    title: 'An Ecolinguistic Study of The Island of Missing Trees and There Are Rivers in the Sky',
    description: 'MA English dissertation focusing on metaphors of nature in contemporary fiction.',
    type: 'Dissertation'
  },
  {
    title: 'Between Trees and Rivers: Ecological Displacement and the Poetics of Belonging',
    description: "Written under the guidance of Dr. Shahila Afsar, this paper explores the intersection of ecological displacement and the poetics of belonging in Elif Shafak's The Island of Missing Trees (2021) and There Are Rivers in the Sky (2024).",
    type: 'Research Paper'
  },
  {
    title: 'Not-Speaking as Speech: Rethinking Silence in Classrooms and WhatsApp Spaces',
    description: 'Studied silence as a form of communication in classrooms and digital spaces, analyzing how pauses and non-responses encode power, gender dynamics, and social hierarchy.',
    type: 'Research Study'
  },
  {
    title: "Rooted in Exile: Ecological and Linguistic Displacement in 'The Island of Missing Trees'",
    description: "Explores the intersections of migration, ecological displacement, and identity in Elif Shafak's The Island of Missing Trees (2021).",
    type: 'Research Paper'
  },
  {
    title: "The Construction of Female Identity in K. R Meera's Novels",
    description: "Offers analysis of K.R. Meera's Meerasadhu in its original Malayalam.",
    type: 'Literary Analysis'
  },
  {
    title: 'The Linguistic Strategies of Identity Construction in Multilingual Urban Youth Communities',
    description: 'Term paper investigating linguistic strategies used by urban youth to express identity.',
    type: 'Term Paper'
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 px-6 bg-slate-50">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-3 mb-12">
          <FileText className="text-slate-700" size={32} />
          <h2 className="text-4xl font-bold text-slate-800">Research Projects</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <div key={index} className="bg-white rounded-xl p-6 border border-slate-200 hover:shadow-lg transition">
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-lg font-bold text-slate-800 flex-1">{project.title}</h3>
              </div>
              <span className="inline-block px-3 py-1 bg-slate-100 text-slate-700 text-xs rounded-full mb-3">
                {project.type}
              </span>
              <p className="text-slate-600 leading-relaxed">{project.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}