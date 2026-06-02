import { Link } from 'react-router-dom';
import { useStore } from '../lib/store';
import { worlds } from '../data/worlds';
import { levels } from '../data/levels';
import { ProgressRing } from '../components/ProgressRing';
import { LevelCard } from '../components/LevelCard';
import { Play, Award, Zap, ChevronRight, CheckCircle2 } from 'lucide-react';

export function Dashboard() {
  const { xp, streak, completedLevels, unlockedWorlds } = useStore();

  const totalLevels = levels.length;
  const progressPercent = (completedLevels.length / totalLevels) * 100;

  // Find current world
  const currentWorldId = Math.max(...unlockedWorlds);
  const currentWorld = worlds.find(w => w.id === currentWorldId);

  // Find next uncompleted level
  const nextLevel = levels.find(c => !completedLevels.includes(c.id)) || levels[levels.length - 1];
  const isFinished = completedLevels.includes(nextLevel.id);

  // Recent completed
  const recentCompletedIds = [...completedLevels].slice(-3).reverse();
  const recentCompleted = recentCompletedIds.map(id => levels.find(c => c.id === id)).filter(Boolean);

  return (
    <div className="max-w-5xl mx-auto w-full px-6 py-8">
      <div className="flex flex-col md:flex-row gap-8 mb-12 items-center">
        <div className="flex-1">
          <h1 className="text-4xl font-black mb-2 text-textMain">Welcome back.</h1>
          <p className="text-textMuted text-lg font-medium">Ready for your next mission?</p>
        </div>

        <div className="flex items-center gap-6 bg-white p-6 rounded-3xl border border-border shadow-sm">
          <div>
            <div className="text-sm font-bold text-textMuted mb-1 flex items-center gap-2 uppercase tracking-wide">
              <Award className="w-4 h-4 text-primary" /> Total XP
            </div>
            <div className="text-3xl font-black">{xp}</div>
          </div>
          <div className="w-px h-12 bg-border"></div>
          <div>
            <div className="text-sm font-bold text-textMuted mb-1 flex items-center gap-2 uppercase tracking-wide">
              <Zap className="w-4 h-4 text-amber-500" /> Day Streak
            </div>
            <div className="text-3xl font-black">{streak}</div>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-8">
          {/* Current Mission */}
          <section>
            <h2 className="text-2xl font-black mb-6">Up Next</h2>
            <div className="bg-white p-8 rounded-3xl border border-border shadow-md flex flex-col md:flex-row items-center gap-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>

              <div className="flex-1 relative z-10">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 text-primary font-bold text-xs uppercase tracking-wider rounded-lg mb-4">
                  {currentWorld?.name || 'World'} • Level {nextLevel.id}
                </div>
                <h3 className="text-3xl font-black mb-3">{nextLevel.title}</h3>
                <p className="text-textMuted mb-8 font-medium leading-relaxed">{nextLevel.scenario}</p>
                <Link
                  to={`/challenge/${nextLevel.id}`}
                  className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-white font-bold rounded-xl hover:bg-primaryHover transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5"
                >
                  {isFinished ? (
                    <>
                      <CheckCircle2 className="w-5 h-5" />
                      Review Mission
                    </>
                  ) : (
                    <>
                      <Play className="w-5 h-5 fill-white" />
                      Continue Mission
                    </>
                  )}
                </Link>
              </div>
              <div className="w-32 h-32 md:w-40 md:h-40 flex-shrink-0 relative z-10">
                <div className="w-full h-full bg-blue-50 rounded-full border-8 border-white shadow-lg flex items-center justify-center">
                  <span className="text-4xl font-black text-primary">{nextLevel.id}</span>
                </div>
              </div>
            </div>
          </section>

          {/* Recent Activity */}
          {recentCompleted.length > 0 && (
            <section>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold">Recent Activity</h2>
                <Link to="/worlds" className="text-sm font-bold text-primary hover:text-primaryHover flex items-center gap-1">
                  View All <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
              <div className="space-y-4">
                {recentCompleted.map(level => (
                  <LevelCard key={level.id} level={level} isLocked={false} />
                ))}
              </div>
            </section>
          )}
        </div>

        <div className="space-y-8">
          {/* Overall Progress */}
          <section className="bg-white p-8 rounded-3xl border border-border shadow-sm text-center">
            <h2 className="text-xl font-bold mb-8">Course Progress</h2>
            <div className="flex justify-center mb-8">
              <ProgressRing radius={80} stroke={14} progress={progressPercent} />
            </div>
            <div>
              <p className="text-textMuted font-medium">
                <span className="font-black text-textMain text-xl mr-1">{completedLevels.length}</span>
                of {totalLevels} missions completed
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
