import { GraduationCap, MapPin, Calendar } from 'lucide-react';

export function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-slate-900 mb-12 text-center">
          About Me
        </h2>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-lg text-slate-700 mb-6 leading-relaxed">
              I'm a passionate Computer Science and Artificial Intelligence student at Capital University,
              with a strong foundation in full-stack development and a keen interest in solving complex problems
              through technology.
            </p>

            <p className="text-lg text-slate-700 mb-6 leading-relaxed">
              My experience spans from developing web applications with modern frameworks to participating in
              competitive programming contests. I thrive in collaborative environments and am always eager to
              learn new technologies.
            </p>

            <div className="space-y-4">
              <div className="flex items-center gap-3 text-slate-700">
                <GraduationCap className="text-blue-600" size={24} />
                <span>B.Sc. Computer Science & AI, Capital University</span>
              </div>

              <div className="flex items-center gap-3 text-slate-700">
                <Calendar className="text-blue-600" size={24} />
                <span>Expected Graduation: 2027</span>
              </div>

              <div className="flex items-center gap-3 text-slate-700">
                <MapPin className="text-blue-600" size={24} />
                <span>Giza, Egypt</span>
              </div>
            </div>
          </div>

          <div className="bg-slate-50 p-8 rounded-xl">
            <h3 className="text-2xl font-bold text-slate-900 mb-6">Languages</h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="font-semibold text-slate-700">Arabic</span>
                  <span className="text-slate-600">Native</span>
                </div>
                <div className="h-2 bg-slate-200 rounded-full">
                  <div className="h-full bg-blue-600 rounded-full" style={{ width: '100%' }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <span className="font-semibold text-slate-700">English</span>
                  <span className="text-slate-600">Professional</span>
                </div>
                <div className="h-2 bg-slate-200 rounded-full">
                  <div className="h-full bg-blue-600 rounded-full" style={{ width: '90%' }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <span className="font-semibold text-slate-700">German</span>
                  <span className="text-slate-600">B2</span>
                </div>
                <div className="h-2 bg-slate-200 rounded-full">
                  <div className="h-full bg-blue-600 rounded-full" style={{ width: '70%' }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
