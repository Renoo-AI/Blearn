import { ShieldCheck } from 'lucide-react';

export function ProductLabShell({ children, appName, platform = 'mobile' }) {
  if (platform === 'mobile') {
    return (
      <div className="flex justify-center my-8">
        <div className="w-[320px] sm:w-[375px] h-[650px] bg-white rounded-[2.5rem] border-[8px] border-gray-800 shadow-2xl overflow-hidden relative flex flex-col">
          {/* Mobile Notch */}
          <div className="absolute top-0 inset-x-0 h-6 bg-gray-800 rounded-b-2xl w-40 mx-auto z-50 flex items-center justify-center">
             <div className="w-12 h-1.5 bg-gray-900 rounded-full"></div>
          </div>

          {/* App Header */}
          <div className="pt-8 pb-3 px-4 bg-gray-100 text-gray-800 font-bold flex items-center justify-center shadow-sm z-40 border-b border-gray-200">
            {appName}
          </div>

          {/* App Content */}
          <div className="flex-1 overflow-y-auto bg-gray-50 relative">
            {children}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex justify-center my-8">
      <div className="w-full max-w-4xl bg-white rounded-xl border border-border shadow-2xl overflow-hidden flex flex-col ring-1 ring-gray-900/5">
        {/* Browser Header / OS Window */}
        <div className="h-12 bg-gradient-to-b from-gray-50 to-gray-100 border-b border-gray-200 flex items-center px-4 gap-4">
           {/* macOS style buttons */}
           <div className="flex gap-2">
             <div className="w-3 h-3 rounded-full bg-red-400 border border-red-500 shadow-sm"></div>
             <div className="w-3 h-3 rounded-full bg-amber-400 border border-amber-500 shadow-sm"></div>
             <div className="w-3 h-3 rounded-full bg-green-400 border border-green-500 shadow-sm"></div>
           </div>

           {/* Address Bar */}
           <div className="flex-1 max-w-2xl bg-white rounded-md text-xs px-3 py-1.5 text-gray-600 font-mono text-center truncate border border-gray-300 shadow-inner flex items-center justify-center gap-2">
             <ShieldCheck className="w-3 h-3 text-gray-400" />
             {appName}
           </div>
        </div>

        {/* Web Content */}
        <div className="flex-1 bg-white relative min-h-[400px]">
          {children}
        </div>
      </div>
    </div>
  );
}
