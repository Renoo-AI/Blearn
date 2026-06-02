import { useParams, Navigate, Link } from 'react-router-dom';
import { levels } from '../data/levels';
import { worlds } from '../data/worlds';
import { ChallengeEngine } from '../components/ChallengeEngine';
import { useStore } from '../lib/store';
import { ChevronLeft } from 'lucide-react';

export function ChallengePage() {
  const { number } = useParams();
  const levelId = number; // already a string like "0.1"
  const { unlockedWorlds, completedLevels } = useStore();

  const level = levels.find(l => l.id === levelId);

  if (!level) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center text-center p-6">
        <h1 className="text-4xl font-black mb-4">Mission Not Found</h1>
        <p className="text-textMuted mb-8 text-lg">The requested mission does not exist or is not part of Season 1.</p>
        <Link to="/worlds" className="px-8 py-3 bg-primary text-white font-bold rounded-xl hover:bg-primaryHover">
          Return to Worlds
        </Link>
      </div>
    );
  }

  // Determine if it's locked
  let isLocked = false;
  const levelIndex = levels.findIndex(l => l.id === levelId);

  if (levelIndex > 0) {
    const prevLevel = levels[levelIndex - 1];
    const prevCompleted = completedLevels.includes(prevLevel.id);
    const worldUnlocked = unlockedWorlds.includes(level.worldId);

    // Allow revisiting completed challenges
    const isAlreadyCompleted = completedLevels.includes(level.id);

    if (!isAlreadyCompleted && (!prevCompleted || !worldUnlocked)) {
      isLocked = true;
    }
  }

  if (isLocked) {
     return (
      <div className="flex-1 flex flex-col items-center justify-center text-center p-6">
        <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-6">
           <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-500"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
        </div>
        <h1 className="text-3xl font-black mb-4">Mission Locked</h1>
        <p className="text-textMuted mb-8 text-lg max-w-md">You must complete previous missions to access this area.</p>
        <Link to="/worlds" className="px-8 py-3 bg-primary text-white font-bold rounded-xl hover:bg-primaryHover">
          Return to Worlds
        </Link>
      </div>
    );
  }

  const nextLevelId = levelIndex < levels.length - 1 ? levels[levelIndex + 1].id : null;
  const world = worlds.find(w => w.id === level.worldId);

  return (
    <div className="flex-1 bg-background">
      <div className="max-w-7xl mx-auto px-6 py-6 mb-2">
        <Link to="/worlds" className="inline-flex items-center gap-2 text-textMuted hover:text-textMain transition-colors font-bold text-sm">
          <ChevronLeft className="w-5 h-5" />
          Back to {world?.name || 'Worlds'}
        </Link>
      </div>
      <div className="px-6">
        <ChallengeEngine challenge={level} nextLevelId={nextLevelId} />
      </div>
    </div>
  );
}
