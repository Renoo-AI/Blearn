import { Link } from 'react-router-dom';
import { CheckCircle2, Lock, Play } from 'lucide-react';
import { useStore } from '../lib/store';

export function LevelCard({ level, isLocked }) {
  const { completedLevels } = useStore();
  const isCompleted = completedLevels.includes(level.id);

  return (
    <Link
      to={isLocked ? '#' : `/challenge/${level.id}`}
      className={`block p-4 rounded-2xl border shadow-sm transition-all group ${
        isLocked
          ? 'border-border/50 bg-gray-50 cursor-not-allowed opacity-70'
          : isCompleted
            ? 'border-success/30 bg-success/5 hover:border-success/50'
            : 'border-border bg-surface hover:border-primary hover:shadow-md'
      }`}
    >
      <div className="flex items-center gap-4">
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${
          isLocked
            ? 'bg-gray-200 text-gray-500'
            : isCompleted
              ? 'bg-success/20 text-success'
              : 'bg-primary/10 text-primary'
        }`}>
          {isLocked ? (
            <Lock className="w-5 h-5" />
          ) : isCompleted ? (
            <CheckCircle2 className="w-6 h-6" />
          ) : (
            <span className="font-black">{level.id}</span>
          )}
        </div>
        <div className="flex-1">
          <h4 className={`font-bold transition-colors ${isLocked ? 'text-gray-500' : 'text-textMain group-hover:text-primary'}`}>
            {level.title}
          </h4>
          <div className="flex gap-3 text-xs text-textMuted mt-1 font-medium">
            <span className="uppercase tracking-wide">{level.difficulty}</span>
            <span>•</span>
            <span>+{level.xpReward} XP</span>
          </div>
        </div>
        {!isLocked && !isCompleted && (
          <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
            <Play className="w-4 h-4 ml-0.5" />
          </div>
        )}
      </div>
    </Link>
  );
}
