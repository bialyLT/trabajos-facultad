import { useState, useEffect } from 'react';
import api from '../services/api';
import PredictionResult from './PredictionResult';

function PredictionForm() {
    const [formData, setFormData] = useState({});
    const [uniqueValues, setUniqueValues] = useState(null);
    const [loading, setLoading] = useState(true);
    const [predicting, setPredicting] = useState(false);
    const [result, setResult] = useState(null);
    const [error, setError] = useState(null);

    useEffect(() => {
        loadFormOptions();
    }, []);

    const loadFormOptions = async () => {
        try {
            const data = await api.getRulesInfo();
            setUniqueValues(data.unique_values);

            // Initialize form with first option of each field
            const initialData = {};
            Object.keys(data.unique_values).forEach((key) => {
                if (data.unique_values[key].options.length > 0) {
                    initialData[key] = data.unique_values[key].options[0].code;
                }
            });
            setFormData(initialData);
            setLoading(false);
        } catch (err) {
            console.error('Error loading form options:', err);
            setError('Error al cargar las opciones del formulario');
            setLoading(false);
        }
    };

    const handleChange = (field, value) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setPredicting(true);
        setError(null);
        setResult(null);

        try {
            const response = await api.classifyMushroom(formData);
            // Build a local record to save in localStorage
            const newRecord = {
                id: Date.now(),
                predicted_class: response.prediction,
                created_at: new Date().toISOString(),
                ...Object.fromEntries(
                    Object.entries(formData).map(([k, v]) => [k.replace(/-/g, '_'), v])
                )
            };
            // Save to localStorage
            const KEY = 'mushroom_classifications';
            const existing = JSON.parse(localStorage.getItem(KEY) || '[]');
            existing.unshift(newRecord);
            // Keep only last 100 records
            localStorage.setItem(KEY, JSON.stringify(existing.slice(0, 100)));
            // Dispatch a global event so other components (e.g. history) update
            window.dispatchEvent(new CustomEvent('classification_saved', { detail: newRecord }));

            // Return response + saved info for UI
            setResult({ ...response, saved_record: newRecord });
        } catch (err) {
            console.error('Error predicting:', err);
            setError('Error al realizar la clasificación');
        } finally {
            setPredicting(false);
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center py-20">
                <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-green-400"></div>
            </div>
        );
    }

    if (error && !uniqueValues) {
        return (
            <div className="bg-red-500/20 border border-red-500/50 rounded-xl p-6 text-center">
                <p className="text-red-200 text-lg">{error}</p>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl p-8 border border-white/20">
                <h2 className="text-3xl font-bold text-white mb-6">
                    Características del Hongo
                </h2>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {uniqueValues &&
                            Object.entries(uniqueValues).map(([field, data]) => (
                                <div key={field} className="space-y-2">
                                    <label className="block text-sm font-semibold text-gray-200">
                                        {data.name}
                                    </label>
                                    <select
                                        value={formData[field] || ''}
                                        onChange={(e) => handleChange(field, e.target.value)}
                                        className="w-full px-4 py-2 bg-white/20 border border-white/30 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                                    >
                                        {data.options.map((option) => (
                                            <option
                                                key={option.code}
                                                value={option.code}
                                                className="bg-gray-800 text-white"
                                            >
                                                {option.label}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            ))}
                    </div>

                    <div className="flex justify-center pt-4">
                        <button
                            type="submit"
                            disabled={predicting}
                            className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-bold py-4 px-12 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                        >
                            {predicting ? (
                                <span className="flex items-center gap-2">
                                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                                    Analizando...
                                </span>
                            ) : (
                                '🔮 Clasificar Hongo'
                            )}
                        </button>
                    </div>
                </form>

                {error && (
                    <div className="mt-6 bg-red-500/20 border border-red-500/50 rounded-lg p-4">
                        <p className="text-red-200 text-center">{error}</p>
                    </div>
                )}
            </div>

            {result && <PredictionResult result={result} />}
        </div>
    );
}

export default PredictionForm;
