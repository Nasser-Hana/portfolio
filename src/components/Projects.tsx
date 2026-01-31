import { FolderOpen, Users } from 'lucide-react';

export function Projects() {
  const projects = [
    {
      title: 'ATM System',
      tech: 'Python OOP',
      description: 'Developed a comprehensive ATM simulation using object-oriented programming principles',
      highlights: [
        'Implemented secure user authentication and transaction processing',
        'Built account management system with balance tracking',
        'Utilized file handling for data persistence and logging mechanisms',
      ],
    },
    {
      title: 'Hotel Reservation System',
      tech: 'Java OOP',
      description: 'Created a robust hotel reservation platform with room availability tracking',
      highlights: [
        'Implemented guest profile management and booking confirmation',
        'Built payment processing system',
        'Designed an intuitive user interface for seamless user experience',
      ],
    },
    {
      title: 'System Analysis & Design Project',
      tech: 'Team Leader',
      isTeamProject: true,
      description: 'Led a team of 5 in analyzing and designing a comprehensive software solution',
      highlights: [
        'Created UML diagrams and requirement specifications',
        'Designed system architecture and data flow',
        'Managed project timeline, task delegation, and quality assurance',
      ],
    },
    {
      title: 'Software Engineering Projects',
      tech: 'Team Leader',
      isTeamProject: true,
      description: 'Directed development teams through complete software development lifecycle',
      highlights: [
        'Implemented agile methodologies for efficient project management',
        'Ensured code quality through rigorous testing and documentation',
        'Facilitated team collaboration and knowledge sharing',
      ],
    },
  ];

  return (
    <section id="projects" className="py-20 bg-slate-50">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-slate-900 mb-12 text-center">
          Projects
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-shadow"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    {project.isTeamProject ? (
                      <Users className="text-blue-600" size={24} />
                    ) : (
                      <FolderOpen className="text-blue-600" size={24} />
                    )}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900">
                      {project.title}
                    </h3>
                    <p className="text-sm text-blue-600 font-semibold">
                      {project.tech}
                    </p>
                  </div>
                </div>
              </div>

              <p className="text-slate-700 mb-4">{project.description}</p>

              <ul className="space-y-2">
                {project.highlights.map((highlight, highlightIndex) => (
                  <li
                    key={highlightIndex}
                    className="flex items-start gap-2 text-slate-600 text-sm"
                  >
                    <span className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <div className="bg-white p-6 rounded-xl shadow-md inline-block">
            <h3 className="text-xl font-bold text-slate-900 mb-3">
              Competitive Programming
            </h3>
            <p className="text-slate-700 mb-4">
              Active problem solver on LeetCode, CodeForces, and HackerRank
            </p>
            <p className="text-slate-600">
              Specialized in algorithm optimization and data structure implementation
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
