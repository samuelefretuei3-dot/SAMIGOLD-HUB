import { useState } from 'react';

export default function App() {
  const [tab, setTab] = useState('cbt');

  return (
    <div className="min-h-screen bg-[#060913] text-white p-5 flex flex-col gap-5">
      <header className="border-b border-white/10 pb-4">
        <h1 className="text-xl font-bold tracking-wide text-amber-400">
          SAMIGOLD EDUCATIONAL HUB
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          CBT Exams & Live Classes
        </p>
      </header>

      <nav className="flex gap-2">
        <button
          onClick={() => setTab('cbt')}
          className={`px-4 py-2 rounded-lg text-sm font-medium ${
            tab === 'cbt' ? 'bg-amber-400 text-slate-950' : 'bg-white/10 text-white'
          }`}
        >
          CBT Practice
        </button>
        <button
          onClick={() => setTab('live')}
          className={`px-4 py-2 rounded-lg text-sm font-medium ${
            tab === 'live' ? 'bg-amber-400 text-slate-950' : 'bg-white/10 text-white'
          }`}
        >
          Live Classes
        </button>
      </nav>

      <main className="rounded-xl border border-white/10 bg-white/5 p-4 text-sm text-slate-200">
        {tab === 'cbt' ? (
          <p>CBT exam module ready. Connect Supabase questions and timers here.</p>
        ) : (
          <p>Live classes module ready. Connect session schedules and streams here.</p>
        )}
      </main>
    </div>
  );
}
