import { useStore } from '../lib/store';
import { AlertTriangle, Info } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export function Settings() {
  const { resetProgress } = useStore();
  const navigate = useNavigate();

  const handleReset = () => {
    if (window.confirm("Are you sure you want to completely reset your progress? This cannot be undone.")) {
      resetProgress();
      navigate('/');
    }
  };

  return (
    <div className="max-w-2xl mx-auto w-full px-6 py-8">
      <h1 className="text-3xl font-bold mb-8">Settings</h1>

      <div className="space-y-6">
        <div className="p-4 bg-surface border border-border rounded-2xl flex gap-3">
          <Info className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-medium mb-1">Local Storage Only</h3>
            <p className="text-sm text-textMuted leading-relaxed">
              ByteLearn is a private, local-first application. All your progress, XP, and streaks are saved securely in your browser's local storage. No data is sent to any server.
            </p>
          </div>
        </div>

        <div className="p-6 bg-surface border border-border rounded-2xl">
          <h2 className="text-lg font-bold text-error flex items-center gap-2 mb-4">
            <AlertTriangle className="w-5 h-5" /> Danger Zone
          </h2>
          <p className="text-sm text-textMuted mb-6">
            Resetting your progress will permanently delete your XP, streaks, and completed challenges.
          </p>
          <button
            onClick={handleReset}
            className="px-6 py-2.5 bg-error/10 text-error border border-error/20 font-medium rounded-xl hover:bg-error hover:text-white transition-colors"
          >
            Reset All Progress
          </button>
        </div>
      </div>
    </div>
  );
}
