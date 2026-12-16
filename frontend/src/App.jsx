import { useEffect, useState } from 'react';
import Header from './components/Header';
import StageCard from './components/StageCard';
import { getStages, getStageById } from './services/stageService';

export default function App() {
    const [stages, setStages] = useState([]);
    const [loading, setLoading] = useState(true);
    const [erreur, setErreur] = useState('');
    const [recherche, setRecherche] = useState('');
    const [ville, setVille] = useState('');
    const [stageSelectionne, setStageSelectionne] = useState(null);

    useEffect(() => {
        async function chargerStages() {
            try {
                setStages(await getStages());
            } catch (error) {
                setErreur('Impossible de charger les offres.');
            } finally {
                setLoading(false);
            }
        }

        chargerStages();
    }, []);

    async function voirDetails(id) {
        const stage = await getStageById(id);
        setStageSelectionne(stage);
    }

    const stagesFiltres = stages.filter((stage) => {
        const texte = recherche.toLowerCase();
        const correspondRecherche = stage.titre.toLowerCase().includes(texte);
        const correspondVille = ville === '' || stage.ville === ville;

        return correspondRecherche && correspondVille;
    });

        return (
        <div className="min-h-screen bg-slate-50">
            <Header />

            <main className="mx-auto max-w-6xl px-4 py-8">
                <h2 className="mb-5 text-2xl font-bold text-slate-900">
                    Offres de stage
                </h2>

    <div className="mb-6 grid gap-3 sm:grid-cols-3">
        {/* Barre de recherche avec icône */}
        <div className="relative">
            <svg
                className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
            </svg>
            <input
                value={recherche}
                onChange={(e) => setRecherche(e.target.value)}
                placeholder="Rechercher par titre"
                className="w-full rounded-lg border border-slate-300 bg-white pl-10 pr-4 py-2.5
                          text-sm text-slate-700 placeholder-slate-400
                          focus:border-blue-500 focus:ring-2 focus:ring-blue-200
                          transition duration-200 outline-none"
            />
        </div>

        {/* Barre de filtrage par ville avec icône */}
        <div className="relative">
            <svg
                className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                />
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
            </svg>
            <select
                value={ville}
                onChange={(e) => setVille(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white pl-10 pr-4 py-2.5
                          text-sm text-slate-700
                          focus:border-blue-500 focus:ring-2 focus:ring-blue-200
                          transition duration-200 outline-none appearance-none cursor-pointer"
            >
                <option value="">Toutes les villes</option>
                <option value="Casablanca">Casablanca</option>
                <option value="Rabat">Rabat</option>
                <option value="Béni Mellal">Béni Mellal</option>
                <option value="Marrakech">Marrakech</option>
            </select>
            <svg
                className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
            >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
        </div>

        {/* Bouton Réinitialiser */}
        <button
            onClick={() => {
                setRecherche('');
                setVille('');
            }}
            className="rounded-lg bg-red-700 px-5 py-2.5
                      text-sm font-semibold text-white
                      shadow-md hover:bg-red-800
                      hover:shadow-lg transition duration-300
                      flex items-center justify-center gap-2"
        >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                      d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            Réinitialiser les filtres
        </button>
    </div>

                {loading && <p>Chargement des offres...</p>}

                {erreur && <p className="text-red-700">{erreur}</p>}

                {!loading && !erreur && (
                    <>
                        <p className="mb-4 text-sm text-slate-600">
                            {stagesFiltres.length} offre(s) trouvée(s)
                        </p>

                        {stagesFiltres.length === 0 && (
                            <p>Aucune offre trouvée.</p>
                        )}

                        <section className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                            {stagesFiltres.map((stage) => (
                                <StageCard
                                    key={stage.id}
                                    stage={stage}
                                    onVoirDetails={voirDetails}
                                />
                            ))}
                        </section>
                    </>
                )}

                {stageSelectionne && (
                    <aside className="mt-8 rounded-xl border border-blue-200 bg-blue-50 p-5">
                        <h3 className="text-xl font-bold">
                            {stageSelectionne.titre}
                        </h3>

                        <p className="mt-2">
                            {stageSelectionne.description}
                        </p>

                        <button
                            onClick={() => setStageSelectionne(null)}
                            className="mt-4 rounded-lg bg-slate-800 px-4 py-2 text-white"
                        >
                            Fermer
                        </button>
                    </aside>
                )}
            </main>
        </div>
    );
}
