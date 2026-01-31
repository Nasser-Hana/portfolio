import { Heart } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-slate-900 text-white py-8">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <p className="flex items-center justify-center gap-2 text-slate-300">
          Made with <Heart size={16} className="text-red-500 fill-current" /> by Nasser Hana
        </p>
        <p className="text-slate-400 text-sm mt-2">
          © {new Date().getFullYear()} All rights reserved.
        </p>
      </div>
    </footer>
  );
}
