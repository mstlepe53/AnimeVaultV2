import { Link } from 'react-router-dom';
import { Play } from 'lucide-react';

export default function Logo({ className = '' }: { className?: string }) {
  return (
    <Link to="/" className={`flex items-center gap-2 group select-none ${className}`} aria-label="AnimeVault – Home">
      <div className="w-9 h-9 bg-gradient-to-br from-indigo-600 to-purple-700 rounded-xl flex items-center justify-center shrink-0 shadow-lg group-hover:scale-105 transition-transform duration-200">
        <Play className="w-[50%] h-[50%] text-white fill-current ml-[5%]" />
      </div>
      <span className="text-xl font-black tracking-tight text-gray-900 dark:text-white group-hover:opacity-80 transition-opacity">
        Anime<span className="text-indigo-600 dark:text-indigo-400">Vault</span>
      </span>
    </Link>
  );
}
