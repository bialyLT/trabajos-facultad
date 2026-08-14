function PredictionResult({ result }) {
    const isEdible = result.prediction === 'e';
    const predictionText = isEdible ? 'COMESTIBLE' : 'VENENOSO';
    const icon = isEdible ? '✅' : '⚠️';

    return (
        <div className="animate-fadeIn">
            <div
                className={`bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl p-8 border-2 ${isEdible
                        ? 'border-green-500/50 bg-green-500/10'
                        : 'border-red-500/50 bg-red-500/10'
                    }`}
            >
                <div className="text-center mb-6">
                    <div className="text-8xl mb-4 animate-bounce">{icon}</div>
                    <h3 className="text-4xl font-bold text-white mb-2">
                        Resultado: {predictionText}
                    </h3>
                    <p className="text-gray-300 text-lg">
                        {isEdible
                            ? 'Este hongo es seguro para consumo'
                            : '¡PELIGRO! Este hongo es venenoso'}
                    </p>
                </div>

                {result.saved_record && (
                    <div className="mt-6 pt-6 border-t border-white/20">
                        <p className="text-sm text-gray-400 text-center">
                            Clasificación guardada con ID: {result.saved_record.id}
                        </p>
                        <p className="text-xs text-gray-500 text-center mt-1">
                            {new Date(result.saved_record.created_at).toLocaleString('es-AR')}
                        </p>
                    </div>
                )}

                {result.warning && (
                    <div className="mt-4 bg-yellow-500/20 border border-yellow-500/50 rounded-lg p-3">
                        <p className="text-yellow-200 text-sm text-center">{result.warning}</p>
                    </div>
                )}
            </div>
        </div>
    );
}

export default PredictionResult;
