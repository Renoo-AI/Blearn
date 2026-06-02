import { Bot } from 'lucide-react';

export function AssistantBubble({ message, isHint }) {
  if (!message) return null;

  return (
    <div className={`flex items-start gap-4 p-4 rounded-2xl border ${isHint ? 'bg-amber-50 border-amber-200' : 'bg-blue-50 border-blue-100'} mb-6`}>
      <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${isHint ? 'bg-amber-100 text-amber-600' : 'bg-primary/10 text-primary'}`}>
        <Bot className="w-6 h-6" />
      </div>
      <div>
        <div className="text-xs font-bold uppercase tracking-wider mb-1 text-textMuted">Byte Assistant</div>
        <p className={`text-sm leading-relaxed ${isHint ? 'text-amber-900' : 'text-blue-900'}`}>
          {message}
        </p>
      </div>
    </div>
  );
}
