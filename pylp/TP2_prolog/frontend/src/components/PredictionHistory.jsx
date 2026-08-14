import { useState, useEffect } from 'react';
import api from '../services/api';

function PredictionHistory() {
    const [predictions, setPredictions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        loadHistory();

        // Listen for new classifications saved in localStorage
        const onSaved = (e) => {
            const rec = e.detail;
            setPredictions((prev) => [rec, ...prev].slice(0, 100));
            setLoading(false);
        };
        window.addEventListener('classification_saved', onSaved);
        return () => window.removeEventListener('classification_saved', onSaved);
    }, []);

    const loadHistory = async () => {
        try {
            // First load local stored history
            const KEY = 'mushroom_classifications';
            const local = JSON.parse(localStorage.getItem(KEY) || '[]');
            if (local && local.length > 0) {
                setPredictions(local);
                setLoading(false);
                return;
            }

            // If no local history, fallback to API (server-side persisted history, if any)
            const data = await api.getClassificationHistory();
            setPredictions(data);
            setLoading(false);
        } catch (err) {
            console.error('Error loading history:', err);
            setError('Error al cargar el historial');
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center py-20">
                <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-green-400"></div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="bg-red-500/20 border border-red-500/50 rounded-xl p-6 text-center">
                <p className="text-red-200 text-lg">{error}</p>
            </div>
        );
    }

    if (predictions.length === 0) {
        return (
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl p-12 border border-white/20 text-center">
                <div className="text-6xl mb-4">📭</div>
                <h3 className="text-2xl font-bold text-white mb-2">
                    No hay clasificaciones guardadas
                </h3>
                <p className="text-gray-300">
                    Realiza tu primera clasificación para ver el historial aquí
                </p>
            </div>
        );
    }

    return (
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl p-6 border border-white/20">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-3xl font-bold text-white">
                    📜 Historial de Clasificaciones
                </h2>
                <button
                    onClick={loadHistory}
                    className="bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-lg transition-all"
                >
                    🔄 Actualizar
                </button>
            </div>

            <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2">
                {predictions.map((pred) => {
                    const isEdible = pred.predicted_class === 'e';
                    return (
                        <div
                            key={pred.id}
                            className={`p-4 rounded-lg border-l-4 transition-all hover:scale-[1.02] ${isEdible
                                    ? 'bg-green-500/10 border-green-500'
                                    : 'bg-red-500/10 border-red-500'
                                }`}
                        >
                            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                                <div className="flex items-center gap-4">
                                    <div className="text-4xl">
                                        {isEdible ? '✅' : '⚠️'}
                                    </div>
                                    <div>
                                        <h4
                                            className={`text-xl font-bold ${isEdible ? 'text-green-400' : 'text-red-400'
                                                }`}
                                        >
                                            {isEdible ? 'COMESTIBLE' : 'VENENOSO'}
                                        </h4>
                                        <p className="text-sm text-gray-400">
                                            ID: {pred.id} | {new Date(pred.created_at).toLocaleString('es-AR')}
                                        </p>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-xs text-gray-300">
                                    <div>
                                        <span className="font-semibold">Olor:</span> {pred.odor}
                                    </div>
                                    <div>
                                        <span className="font-semibold">Color sombrero:</span> {pred.cap_color}
                                    </div>
                                    <div>
                                        <span className="font-semibold">Tamaño láminas:</span> {pred.gill_size}
                                    </div>
                                    <div>
                                        <span className="font-semibold">Hábitat:</span> {pred.habitat}
                                    </div>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            <div className="mt-4 text-center text-gray-400 text-sm">
                Total: {predictions.length} clasificaciones
            </div>
        </div>
    );
}

export default PredictionHistory;
