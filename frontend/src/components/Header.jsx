export default function Header() {
    return (
        <div className="bg-slate-100 py-4 px-4">
            <header className="mx-auto max-w-6xl bg-slate-900 text-white rounded-xl shadow-lg flex items-center gap-3 px-5 py-3">
                {/* Icône */}
                <div className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center border border-white/10">
                    <svg className="w-5 h-5 text-blue-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                              d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                </div>

                {/* Titre */}
                <h1 className="text-xl font-bold">
                    Smart<span className="text-blue-300">Stage</span>
                </h1>

                {/* Sous-titre */}
                <span className="text-xs text-slate-400 hidden sm:inline ml-2">
                    — Découvrez votre prochain stage
                </span>
            </header>
        </div>
    );
}