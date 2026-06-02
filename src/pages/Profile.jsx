import { useStore } from '../lib/store';
import { levels } from '../data/levels';
import { Award, Zap, Shield, Target, Trophy, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Profile() {
  const { xp, streak, completedLevels } = useStore();

  const rank = xp < 100 ? 'Security Rookie' : xp < 300 ? 'Systems Analyst' : xp < 600 ? 'Defense Specialist' : 'Lead Operator';

  const achievements = [
    { id: 'first', title: 'First Mission', desc: 'Complete level 0.0', icon: Target, unlocked: completedLevels.includes("0.0") },
    { id: 'payball', title: 'PayBall Defender', desc: 'Complete World 0', icon: Shield, unlocked: completedLevels.includes("0.5") },
    { id: 'awazoon', title: 'Awazoon Analyst', desc: 'Complete World 1', icon: Shield, unlocked: completedLevels.includes("1.5") },
    { id: 'netflex', title: 'Netflex Guardian', desc: 'Complete World 2', icon: Shield, unlocked: completedLevels.includes("2.5") },
    { id: 'bluebank', title: 'BlueBank Reviewer', desc: 'Complete World 3', icon: Shield, unlocked: completedLevels.includes("3.5") },
    { id: 'chattr', title: 'Chattr Protector', desc: 'Complete World 4', icon: Shield, unlocked: completedLevels.includes("4.5") },
    { id: 'cloudbox', title: 'CloudBox Keeper', desc: 'Complete World 5', icon: Shield, unlocked: completedLevels.includes("5.5") },
    { id: 'xp100', title: 'Century Mark', desc: 'Earn 100 XP', icon: Award, unlocked: xp >= 100 },
    { id: 'streak7', title: 'Dedicated', desc: 'Reach a 7-day streak', icon: Zap, unlocked: streak >= 7 },
    { id: 'season1', title: 'Season 1 Complete', desc: 'Finish all 36 missions', icon: Trophy, unlocked: completedLevels.includes("5.5") },
  ];

  return (
    <div className="max-w-4xl mx-auto w-full px-6 py-8">
      <div className="flex justify-between items-center mb-12">
        <h1 className="text-4xl font-black text-textMain">Agent Profile</h1>
        <Link to="/settings" className="px-6 py-2 bg-white border border-border shadow-sm rounded-full text-sm font-bold hover:bg-gray-50 transition-colors">
          Settings
        </Link>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-12">
        <StatCard icon={Trophy} label="Current Rank" value={rank} color="text-purple-600" bg="bg-purple-50" />
        <StatCard icon={Award} label="Total XP" value={xp} color="text-primary" bg="bg-blue-50" />
        <StatCard icon={Zap} label="Day Streak" value={streak} color="text-amber-500" bg="bg-amber-50" />
      </div>

      <section>
        <h2 className="text-2xl font-black mb-6 text-textMain">Achievements</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {achievements.map((a) => (
            <div key={a.id} className={`flex items-center gap-5 p-5 rounded-2xl border shadow-sm transition-all ${a.unlocked ? 'border-border bg-white hover:shadow-md' : 'border-gray-200 bg-gray-50 opacity-60'}`}>
              <div className={`w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 ${a.unlocked ? 'bg-primary/10 text-primary' : 'bg-gray-200 text-gray-400'}`}>
                <a.icon className="w-7 h-7" />
              </div>
              <div>
                <h3 className="font-bold text-textMain text-lg mb-0.5">{a.title}</h3>
                <p className="text-sm text-textMuted font-medium">{a.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function StatCard({ icon: Icon, label, value, color, bg }) {
  return (
    <div className="p-8 bg-white border border-border rounded-3xl text-center shadow-sm">
      <div className="flex justify-center mb-6">
        <div className={`w-16 h-16 rounded-2xl ${bg} flex items-center justify-center`}>
          <Icon className={`w-8 h-8 ${color}`} />
        </div>
      </div>
      <div className="text-3xl font-black mb-2 text-textMain">{value}</div>
      <div className="text-xs font-bold text-textMuted uppercase tracking-widest">{label}</div>
    </div>
  );
}
