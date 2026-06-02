import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';
import { useStore } from '../lib/store';

export function WorldCard({ world }) {
  const { unlockedWorlds, completedLevels } = useStore();

  const isUnlocked = unlockedWorlds.includes(world.id);
  const IconComponent = Icons[world.icon] || Icons.Box;

  // Calculate progress based on string level IDs (e.g. "0.0", "0.1")
  const worldLevels = Array.from({ length: world.levelsCount }, (_, i) => `${world.id}.${i}`);
  const completedInWorld = worldLevels.filter(id => completedLevels.includes(id)).length;
  const progressPercent = (completedInWorld / world.levelsCount) * 100;

  // Find next uncompleted level or the last level if all completed
  const nextLevel = worldLevels.find(id => !completedLevels.includes(id)) || worldLevels[worldLevels.length - 1];

  return (
    <div className={`relative p-6 rounded-3xl border shadow-soft transition-all hover:shadow-float ${isUnlocked ? 'border-border bg-surface' : 'border-border/50 bg-surface/50 opacity-75'}`}>
      <div className="relative z-10 flex flex-col h-full">
        <div className="flex items-start justify-between mb-4">
          <div className={`w-12 h-12 flex items-center justify-center rounded-2xl bg-gradient-to-br ${isUnlocked ? world.color : 'from-gray-300 to-gray-400'}`}>
            <IconComponent className="w-6 h-6 text-white" />
          </div>
          {!isUnlocked && (
            <div className="px-3 py-1 bg-gray-100 rounded-full text-xs font-bold text-gray-500 flex items-center gap-1 uppercase tracking-wider">
              <Icons.Lock className="w-3 h-3" /> Locked
            </div>
          )}
        </div>

        <div className="text-xs font-bold text-primary mb-1 uppercase tracking-wider">World {world.id}</div>
        <h3 className="text-xl font-bold mb-2 text-textMain">{world.name}</h3>
        <p className="text-sm text-textMuted mb-6 flex-1 leading-relaxed">{world.description}</p>

        {isUnlocked ? (
          <div className="space-y-4 mt-auto">
            <div>
              <div className="flex justify-between text-xs font-bold text-textMuted mb-2 uppercase">
                <span>Progress</span>
                <span>{completedInWorld}/{world.levelsCount}</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-2">
                <div
                  className={`h-full rounded-full bg-gradient-to-r ${world.color} transition-all duration-500`}
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>
            <Link
              to={`/challenge/${nextLevel}`}
              className="block w-full py-3 bg-primary text-white text-center font-bold rounded-xl hover:bg-primaryHover transition-colors shadow-sm hover:shadow-md"
            >
              {completedInWorld === 0 ? 'Start Mission' : completedInWorld === world.levelsCount ? 'Review World' : 'Continue'}
            </Link>
          </div>
        ) : (
          <div className="mt-auto pt-4 border-t border-border">
            <p className="text-xs font-medium text-textMuted">Complete previous worlds to unlock.</p>
          </div>
        )}
      </div>
    </div>
  );
}
