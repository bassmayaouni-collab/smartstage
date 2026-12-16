
export default function StageCard({ stage, onVoirDetails }) {
    return (
        <article className="rounded-2xl border border-red-200
                            bg-white p-6 shadow-md
                            hover:shadow-x1 transition duration-300">

            <h3 className="text-lg font-bold text-red-700">
                {stage.titre}
            </h3>

            <p className="mt-2 text-sm text-slate-600">
                {stage.entreprise} — {stage.ville}
            </p>

            <p className="mt-2 text-sm font-medium text-slate-700">
                {stage.domaine}
            </p>

            <p className="mt-1 text-sm text-slate-500">
                Durée : {stage.duree}
            </p>

            <button
                onClick={() => onVoirDetails(stage.id)}
                className="mt-4 rounded-lg bg-green-700 px-5 py-2
                           text-sm font-semibold text-white
                           hover:bg-green-900 transition"
            >
                Voir les détails
            </button>

        </article>
    );
}
