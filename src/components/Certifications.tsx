import { Award, ExternalLink } from 'lucide-react';

export function Certifications() {
  const certifications = [
    {
      title: 'Python for Data Science & AI',
      issuer: 'IBM',
      year: '2023',
      file: '/certificates/certificate_from_ibm_python.pdf',
    },
    {
      title: 'Crash Course for Python',
      issuer: 'Google',
      year: '2023',
      file: '/certificates/certificate_from_google_python.pdf',
    },
    {
      title: 'ICPC ECPC Qualifications Contest',
      issuer: 'ICPC',
      year: '2025',
      file: '/certificates/2026-ecpc_q_4-nasser_hana-place.pdf',
      achievement: '105th Place',
    },
    {
      title: 'Full Stack Web Development with Python',
      issuer: 'Information Technology Institute',
      year: '2024',
    },
    {
      title: 'Database Design and Management',
      issuer: 'Manara',
      year: '2023',
    },
    {
      title: 'Programming with JavaScript',
      issuer: 'Meta',
      year: '2023',
    },
  ];

  return (
    <section id="certifications" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-slate-900 mb-12 text-center">
          Certifications
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, index) => (
            <div
              key={index}
              className="bg-slate-50 p-6 rounded-xl shadow-md hover:shadow-xl transition-shadow group"
            >
              <div className="flex items-start gap-3 mb-4">
                <div className="p-2 bg-blue-100 rounded-lg flex-shrink-0">
                  <Award className="text-blue-600" size={24} />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-slate-900 mb-1 leading-tight">
                    {cert.title}
                  </h3>
                  <p className="text-blue-600 font-semibold text-sm">
                    {cert.issuer}
                  </p>
                  <p className="text-slate-600 text-sm">{cert.year}</p>
                  {cert.achievement && (
                    <p className="text-green-600 font-semibold text-sm mt-1">
                      {cert.achievement}
                    </p>
                  )}
                </div>
              </div>

              {cert.file && (
                <a
                  href={cert.file}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-blue-600 hover:text-blue-700 text-sm font-semibold"
                >
                  <span>View Certificate</span>
                  <ExternalLink size={16} />
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
