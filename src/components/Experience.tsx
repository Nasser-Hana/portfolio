import { Briefcase, Calendar } from 'lucide-react';

export function Experience() {
  return (
    <section id="experience" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-slate-900 mb-12 text-center">
          Professional Experience
        </h2>

        <div className="max-w-3xl mx-auto">
          <div className="relative pl-8 pb-12 border-l-2 border-blue-600">
            <div className="absolute -left-3 top-0 w-6 h-6 bg-blue-600 rounded-full border-4 border-white"></div>

            <div className="bg-slate-50 p-6 rounded-xl">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-slate-900">
                    Full Stack Web Development Intern
                  </h3>
                  <p className="text-lg text-blue-600 font-semibold">
                    Information Technology Institute (iTi)
                  </p>
                </div>
                <div className="flex items-center gap-2 text-slate-600 bg-white px-3 py-1 rounded-lg">
                  <Calendar size={16} />
                  <span>2024</span>
                </div>
              </div>

              <p className="text-slate-600 mb-4">Cairo, Egypt</p>

              <ul className="space-y-3">
                <li className="flex items-start gap-3 text-slate-700">
                  <span className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 flex-shrink-0"></span>
                  <span>Developed responsive web applications using Python, Django, and Flask</span>
                </li>
                <li className="flex items-start gap-3 text-slate-700">
                  <span className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 flex-shrink-0"></span>
                  <span>Implemented database solutions with MySQL</span>
                </li>
                <li className="flex items-start gap-3 text-slate-700">
                  <span className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 flex-shrink-0"></span>
                  <span>Collaborated in an agile development environment</span>
                </li>
                <li className="flex items-start gap-3 text-slate-700">
                  <span className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 flex-shrink-0"></span>
                  <span>Created RESTful APIs for client-server communication</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
