import { useState } from 'react';
import { worlds } from '../data/worlds';
import { levels } from '../data/levels';
import { WorldCard } from '../components/WorldCard';
import { LevelCard } from '../components/LevelCard';
import { useStore } from '../lib/store';

export function Worlds() {
  const [expandedWorld, setExpandedWorld] = useState(null);
  const { unlockedWorlds, completedLevels } = useStore();

  const toggleWorld = (worldId) => {
    if (expandedWorld === worldId) {
      setExpandedWorld(null);
    } else {
      setExpandedWorld(worldId);
    }
  };

  return (
    <div className="max-w-5xl mx-auto w-full px-6 py-8 pb-24">
      <div className="mb-12">
        <h1 className="text-4xl font-black mb-3">Worlds</h1>
        <p className="text-textMuted text-lg font-medium">Complete missions to unlock new fictional companies.</p>
      </div>

      <div className="space-y-8">
        {worlds.map((world) => {
          const isUnlocked = unlockedWorlds.includes(world.id);
          const worldLevels = levels.filter(l => l.worldId === world.id);
          const isExpanded = expandedWorld === world.id;

          return (
            <div key={world.id} className="space-y-6">
              <div
                className="cursor-pointer"
                onClick={() => isUnlocked && toggleWorld(world.id)}
              >
                <WorldCard world={world} />
              </div>

              {isExpanded && isUnlocked && (
                <div className="pl-6 md:pl-12 space-y-4 relative border-l-4 border-gray-100 ml-6 md:ml-8 py-2">
                  {worldLevels.map((level, index) => {
                    // Level is unlocked if it's the first one, or if the previous one is completed
                    const isLevelUnlocked = index === 0 || completedLevels.includes(worldLevels[index - 1].id);

                    return (
                      <div key={level.id} className="relative">
                        <div className="absolute -left-[30px] md:-left-[38px] top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-white border-4 border-gray-200 z-10" />
                        <LevelCard level={level} isLocked={!isLevelUnlocked} />
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}

        {/* Season 2 Locked state */}
        <div className="p-8 rounded-3xl border-2 border-dashed border-gray-300 bg-gray-50 text-center opacity-70">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-200 text-gray-500 mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-lock"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
          </div>
          <h3 className="text-xl font-bold mb-2">Season 2: Coming Soon</h3>
          <p className="text-textMuted font-medium">More worlds and advanced concepts are currently under construction.</p>
        </div>
      </div>
    </div>
  );
}
