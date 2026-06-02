import { Link, useLocation } from 'react-router-dom';
import { useStore } from '../lib/store';
import { Shield, Zap, Award } from 'lucide-react';

export function TopBar() {
  const { xp, streak } = useStore();
  const location = useLocation();

  if (location.pathname === '/') return null; // Don't show on landing page

  return (
    <div className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/app" className="flex items-center gap-2 text-textMain font-bold text-xl">
          <Shield className="w-6 h-6 text-primary" />
          <span>ByteLearn</span>
        </Link>

        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 text-amber-500 font-medium">
            <Zap className="w-5 h-5 fill-amber-500" />
            <span>{streak}</span>
          </div>
          <div className="flex items-center gap-2 text-blue-400 font-medium">
            <Award className="w-5 h-5" />
            <span>{xp} XP</span>
          </div>
          <div className="flex gap-4 ml-4 border-l border-border pl-4">
            <Link to="/worlds" className="text-textMuted hover:text-textMain transition-colors">Worlds</Link>
            <Link to="/profile" className="text-textMuted hover:text-textMain transition-colors">Profile</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
