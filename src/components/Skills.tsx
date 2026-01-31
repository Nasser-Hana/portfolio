import { Code, Globe, Database, Cog } from 'lucide-react';

export function Skills() {
  const skillCategories = [
    {
      icon: Code,
      title: 'Programming Languages',
      skills: ['Python', 'Java', 'JavaScript', 'C', 'C++'],
    },
    {
      icon: Globe,
      title: 'Web Development',
      skills: ['Full-Stack Development', 'HTML', 'CSS', 'Django', 'Flask', 'React'],
    },
    {
      icon: Database,
      title: 'Database & Tools',
      skills: ['MySQL', 'Database Design', 'Git', 'GitHub'],
    },
    {
      icon: Cog,
      title: 'Software Development',
      skills: ['OOP', 'Data Structures', 'Algorithms', 'System Design'],
    },
  ];

  return (
    <section id="skills" className="py-20 bg-slate-50">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-slate-900 mb-12 text-center">
          Technical Skills
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-shadow"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <category.icon className="text-blue-600" size={24} />
                </div>
                <h3 className="font-bold text-slate-900 text-lg">
                  {category.title}
                </h3>
              </div>

              <ul className="space-y-2">
                {category.skills.map((skill, skillIndex) => (
                  <li
                    key={skillIndex}
                    className="text-slate-700 flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 bg-blue-600 rounded-full"></span>
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
