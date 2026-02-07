
import React from 'react';

interface CaptureResultProps {
  success: boolean;
  onBack: () => void;
}

const CaptureResult: React.FC<CaptureResultProps> = ({ success, onBack }) => {
  return (
    <div className="flex flex-col min-h-screen bg-background-light dark:bg-background-dark animate-in fade-in zoom-in duration-300">
      {/* Header */}
      <div className="flex items-center bg-transparent p-4 pb-2 justify-between">
        <div className="flex size-12 items-center justify-center">
          <span className="material-symbols-outlined text-3xl text-primary">stars</span>
        </div>
        <h2 className="text-lg font-bold flex-1 text-center">{success ? 'New Catch!' : 'Try Again!'}</h2>
        <button onClick={onBack} className="flex size-12 items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full">
          <span className="material-symbols-outlined text-3xl">close</span>
        </button>
      </div>

      <div className="flex-1 flex flex-col items-center px-6 pt-4">
        {/* Speech Bubble */}
        <div className={`relative w-full p-6 shadow-md mb-8 bg-white dark:bg-gray-800 border-2 rounded-3xl ${success ? 'border-primary/20' : 'border-red-500/20'}`}>
          <p className="text-center font-bold text-lg leading-tight italic">
            {success 
              ? "\"I'm feeling super energized! Let's go on an adventure together!\""
              : "\"I'm feeling a bit slow today! Let's drink more water and try again tomorrow!\""
            }
          </p>
        </div>

        {/* Character Hero */}
        <div className="relative w-64 h-64 mb-8">
          <div className={`absolute inset-0 rounded-full blur-3xl opacity-20 ${success ? 'bg-primary' : 'bg-primary/10'}`}></div>
          <div className={`w-full h-full rounded-full flex items-center justify-center border-8 ${success ? 'border-primary' : 'border-slate-300 dark:border-slate-700'} bg-white dark:bg-gray-900 shadow-2xl relative`}>
            <div 
              className={`w-full h-full rounded-full bg-center bg-cover ${success ? '' : 'grayscale opacity-70'}`} 
              style={{ backgroundImage: `url("${success 
                ? 'https://lh3.googleusercontent.com/aida-public/AB6AXuBtIcBjXIiuL1w8cNXq_3uEQIex6D14l-FOwcj-BPWMaOF1fmBs07Mr6LBDDEkGe2ucrQYD1VBJhLRpkUe0qwRGf0puTS6ZkvXGMKvMAghcxTtH1LxfbnExMCCZW3Hm1Q-JPoBeOI3fnOoIafl2VJzOamwZSNN4BMgnnsYzoN4RUnhVLQUO6qLAFp5rp_W3RYySyngGePOB-1iePk0tiXLOrmBzUuurOKyILJDRTTm-uGGQqS5E8sZ8DsCTPfCpomuC3OieoCDNERM'
                : 'https://lh3.googleusercontent.com/aida-public/AB6AXuDSilAS7ai3qPx1MP6ofyAK6GCQPGpBVHsFuSw-xpwL8BQdLvOEW8NH4nlv1JGJPRAiLvFg8MeTc0GilRxNgEy17nZdAEVPuc09abp02VMQOrwWxuxOrqUTvzpgrV8wl4uc_CUC1ISpYizr3bn3KISbOPB3-Dh3aahOqMrLfpySUZ9ZTBAQvG9cmuenXUvpN_0ft-xu5-iy4KQS0daNYTYY3n3xIBwDJrNIv2wwRKIGjIBHjhNVbWQ9ie4UU4l7vbT79UZW05UcYD8'
              }")` }}
            />
            {success && (
              <div className="absolute -top-4 -right-4 bg-yellow-400 p-2 rounded-full border-4 border-white dark:border-slate-800 shadow-lg animate-bounce">
                <span className="material-symbols-outlined text-white text-xl fill-1">workspace_premium</span>
              </div>
            )}
          </div>
        </div>

        {/* Message */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2">
            {success ? 'Great Job!' : 'Missed Capture!'}
          </h1>
          <p className="text-slate-500 dark:text-gray-400 font-medium px-4">
            {success 
              ? 'You caught a Fiber-type Poo-kemon!'
              : "Don't worry, even heroes have slow days. Let's power up for tomorrow!"
            }
          </p>
        </div>

        {/* Rewards / Tips */}
        {success ? (
          <div className="w-full bg-white dark:bg-gray-800 p-6 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-700 flex items-center gap-5">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="material-symbols-outlined text-primary text-xl">lightbulb</span>
                <p className="font-bold uppercase tracking-wider text-sm">Pro-Tip</p>
              </div>
              <p className="text-slate-500 dark:text-gray-400 text-sm leading-relaxed">
                Fiber makes your tummy a superhero! Try eating an apple today.
              </p>
            </div>
            <div className="w-16 h-16 bg-primary/20 rounded-2xl flex items-center justify-center shrink-0">
               <span className="material-symbols-outlined text-primary text-3xl">nutrition</span>
            </div>
          </div>
        ) : (
          <div className="w-full space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 px-2 flex items-center gap-2">
              <span className="material-symbols-outlined text-lg">bolt</span>
              Power-Up Tasks
            </h3>
            <div className="flex items-center gap-4 bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-sm">
              <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-500">
                <span className="material-symbols-outlined text-xl">water_drop</span>
              </div>
              <div className="flex-grow">
                <p className="font-bold text-sm">Drink 8 Glasses</p>
              </div>
              <div className="w-6 h-6 rounded-full border-2 border-slate-200"></div>
            </div>
          </div>
        )}
      </div>

      {/* Footer Action */}
      <div className="p-6 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md sticky bottom-0 rounded-t-3xl border-t border-slate-100 dark:border-white/5">
        <button 
          onClick={onBack}
          className={`w-full py-5 rounded-full shadow-lg text-white font-black text-xl tracking-tight transition-all active:scale-95 ${
            success ? 'bg-primary shadow-primary/20' : 'bg-primary shadow-primary/20'
          }`}
        >
          {success ? 'BACK TO MAP' : "I'LL TRY MY BEST!"}
        </button>
        <div className="h-6"></div>
      </div>
    </div>
  );
};

export default CaptureResult;
