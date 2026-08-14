import { useState, useEffect } from 'react';
import api from '../services/api';

function RulesInfo() {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        loadRulesInfo();
    }, []);

    const loadRulesInfo = async () => {
        try {
            const response = await api.getRulesInfo();
            setData(response);
            setLoading(false);
        } catch (err) {
            console.error('Error loading rules info:', err);
            setError('Error al cargar la información del modelo');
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

    return (
        <div className="space-y-6">
            {/* Model Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl p-6 border border-white/20">
                    <h3 className="text-xl font-bold text-white mb-4">📊 Precisión del Modelo</h3>
                    <div className="text-5xl font-bold text-green-400">
                        {(data.accuracy * 100).toFixed(2)}%
                    </div>
                </div>

                <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl p-6 border border-white/20">
                    <h3 className="text-xl font-bold text-white mb-4">⚙️ Mejores Parámetros</h3>
                    <div className="space-y-2 text-gray-300">
                        <p><strong>Profundidad:</strong> {data.best_params.max_depth}</p>
                        <p><strong>Criterio:</strong> {data.best_params.criterion}</p>
                        <p><strong>Min Samples Leaf:</strong> {data.best_params.min_samples_leaf}</p>
                    </div>
                </div>
            </div>

            {/* Feature Importance */}
            {data.feature_importance && (
                <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl p-6 border border-white/20">
                    <h3 className="text-2xl font-bold text-white mb-4">
                        🎯 Características Más Importantes
                    </h3>
                    <div className="space-y-3">
                        {data.feature_importance.labels.map((label, index) => {
                            const value = data.feature_importance.values[index];
                            const percentage = (value * 100).toFixed(1);
                            return (
                                <div key={index} className="space-y-1">
                                    <div className="flex justify-between text-sm text-gray-300">
                                        <span>{label}</span>
                                        <span className="font-semibold">{percentage}%</span>
                                    </div>
                                    <div className="w-full bg-gray-700 rounded-full h-2">
                                        <div
                                            className="bg-gradient-to-r from-green-400 to-emerald-500 h-2 rounded-full transition-all duration-500"
                                            style={{ width: `${percentage}%` }}
                                        ></div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            )}

            {/* Confusion Matrix */}
            {data.confusion_matrix && (
                <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl p-6 border border-white/20">
                    <h3 className="text-2xl font-bold text-white mb-4">
                        📈 Matriz de Confusión
                    </h3>
                    <div className="overflow-x-auto">
                        <table className="w-full text-center text-gray-300">
                            <thead>
                                <tr className="border-b border-white/20">
                                    <th className="p-3"></th>
                                    <th className="p-3 font-semibold">Clasificado: Comestible</th>
                                    <th className="p-3 font-semibold">Clasificado: Venenoso</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr className="border-b border-white/10">
                                    <td className="p-3 font-semibold">Real: Comestible</td>
                                    <td className="p-3 bg-green-500/20">{data.confusion_matrix[0][0]}</td>
                                    <td className="p-3 bg-red-500/20">{data.confusion_matrix[0][1]}</td>
                                </tr>
                                <tr>
                                    <td className="p-3 font-semibold">Real: Venenoso</td>
                                    <td className="p-3 bg-red-500/20">{data.confusion_matrix[1][0]}</td>
                                    <td className="p-3 bg-green-500/20">{data.confusion_matrix[1][1]}</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {/* Decision Tree Rules */}
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl p-6 border border-white/20">
                <h3 className="text-2xl font-bold text-white mb-4">
                    🌳 Reglas del Árbol de Decisión
                </h3>
                <div className="bg-gray-900 rounded-lg p-4 overflow-x-auto max-h-96 overflow-y-auto">
                    <pre className="text-sm text-green-400 font-mono whitespace-pre">
                        {data.rules}
                    </pre>
                </div>
            </div>
        </div>
    );
}

export default RulesInfo;
