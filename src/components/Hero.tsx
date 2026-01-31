import { Github, Linkedin, Mail, FileText } from 'lucide-react';

export function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      <div className="max-w-6xl mx-auto px-6 py-20 text-center">
        <div className="mb-8">
          <img
            src="/photo.jpg"
            alt="Nasser Hana"
            className="w-48 h-48 rounded-full mx-auto border-4 border-blue-500 shadow-2xl object-cover"
          />
        </div>

        <h1 className="text-5xl md:text-7xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-400">
          Nasser Hana
        </h1>

        <p className="text-2xl md:text-3xl text-slate-300 mb-6">
          Computer Science & AI Specialist
        </p>

        <p className="text-lg text-slate-400 mb-12 max-w-2xl mx-auto">
          Full-Stack Developer | Problem Solver | Tech Enthusiast
        </p>

        <div className="flex flex-wrap gap-4 justify-center">
          <a
            href="https://github.com/Nasserhana"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-6 py-3 bg-slate-700 hover:bg-slate-600 rounded-lg transition-colors"
          >
            <Github size={20} />
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/nasser-hana-09b967320"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors"
          >
            <Linkedin size={20} />
            LinkedIn
          </a>

          <a
            href="mailto:nasserhana700@gmail.com"
            className="flex items-center gap-2 px-6 py-3 bg-slate-700 hover:bg-slate-600 rounded-lg transition-colors"
          >
            <Mail size={20} />
            Email
          </a>

          <a
            href="/cv.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-6 py-3 bg-green-600 hover:bg-green-500 rounded-lg transition-colors"
          >
            <FileText size={20} />
            Download CV
          </a>
        </div>
      </div>
    </section>
  );
}
