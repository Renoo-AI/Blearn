import { Link } from 'react-router-dom';
import { Shield, Target, Award, PlayCircle, ChevronRight, Bot } from 'lucide-react';

export function Landing() {
  return (
    <div className="min-h-screen bg-background flex flex-col selection:bg-primary/30 text-textMain">
      <header className="px-6 py-6 flex items-center justify-between max-w-7xl mx-auto w-full">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-primary rounded-xl shadow-md">
            <Shield className="w-7 h-7 text-white" />
          </div>
          <span className="text-2xl font-black tracking-tight">ByteLearn</span>
        </div>
        <Link
          to="/app"
          className="px-6 py-2.5 bg-white text-textMain border border-border shadow-sm font-bold rounded-full hover:bg-gray-50 hover:shadow transition-all"
        >
          Enter App
        </Link>
      </header>

      <main className="flex-1 flex flex-col">
        <section className="flex-1 flex items-center justify-center px-6 py-20 md:py-32 text-center">
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 text-primary font-bold text-sm mb-4">
              <Shield className="w-4 h-4" /> Season 1 Available Now
            </div>
            <h1 className="text-5xl md:text-7xl font-black tracking-tight text-textMain leading-tight">
              Learn cybersecurity <br className="hidden md:block" />
              <span className="text-primary">like a game.</span>
            </h1>
            <p className="text-xl text-textMuted max-w-2xl mx-auto leading-relaxed font-medium">
              Short missions. Real concepts. Safe simulations. Defend fictional companies and learn how modern apps actually break.
            </p>
            <div className="pt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/app"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary text-white text-lg font-bold rounded-full hover:bg-primaryHover transition-all hover:scale-105 shadow-lg hover:shadow-primary/30"
              >
                Start Learning Now
                <ChevronRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </section>

        <section className="py-24 bg-surface border-t border-border">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              <FeatureCard
                icon={Target}
                title="Fictional Worlds"
                desc="Protect apps like PayBall and Netflex from simulated attacks."
              />
              <FeatureCard
                icon={PlayCircle}
                title="1-2 Min Missions"
                desc="Bite-sized, interactive lessons designed for busy minds."
              />
              <FeatureCard
                icon={Bot}
                title="Smart Assistant"
                desc="Byte Assistant guides you with hints and clear explanations."
              />
              <FeatureCard
                icon={Award}
                title="XP & Streaks"
                desc="Build a daily habit, earn badges, and track your progress."
              />
            </div>
          </div>
        </section>
      </main>

      <footer className="py-12 border-t border-border bg-gray-50 text-center">
        <p className="text-textMuted text-sm font-medium">
          © {new Date().getFullYear()} ByteLearn. For educational purposes only. Not a real hacking tool.
        </p>
      </footer>
    </div>
  );
}

function FeatureCard({ icon: Icon, title, desc }) {
  return (
    <div className="p-8 rounded-3xl bg-white border border-border shadow-sm flex flex-col items-start hover:shadow-md transition-all">
      <div className="w-14 h-14 rounded-2xl bg-blue-50 text-primary flex items-center justify-center mb-6">
        <Icon className="w-7 h-7" />
      </div>
      <h3 className="text-xl font-bold mb-3">{title}</h3>
      <p className="text-textMuted leading-relaxed font-medium">{desc}</p>
    </div>
  );
}
