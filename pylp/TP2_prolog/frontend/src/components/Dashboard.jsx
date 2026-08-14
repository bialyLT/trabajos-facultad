import { useState } from 'react';
import RulesInfo from './RulesInfo';
import PredictionForm from './PredictionForm';
import PredictionHistory from './PredictionHistory';

function Dashboard() {
    const [activeTab, setActiveTab] = useState('predict');

    const tabs = [
        { id: 'predict', label: '🍄 Clasificar', icon: '🔮' },
        { id: 'rules', label: 'Información del Modelo', icon: '📊' },
        { id: 'history', label: 'Historial', icon: '📜' },
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-emerald-900 via-teal-900 to-slate-900">
            <div className="container mx-auto px-4 py-8">
                {/* Header */}
                <header className="text-center mb-12">
                    <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-green-400 to-emerald-400">
                            🍄 Clasificador de Hongos
                        </span>
                    </h1>
                    <p className="text-xl text-gray-300">
                        Sistema de clasificación basado en Machine Learning
                    </p>
                </header>

                {/* Tabs */}
                <div className="max-w-6xl mx-auto mb-8">
                    <div className="flex flex-wrap gap-2 justify-center bg-white/10 backdrop-blur-lg rounded-xl p-2 border border-white/20">
                        {tabs.map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${activeTab === tab.id
                                        ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-lg scale-105'
                                        : 'text-gray-300 hover:bg-white/10 hover:text-white'
                                    }`}
                            >
                                <span className="text-2xl">{tab.icon}</span>
                                <span className="hidden sm:inline">{tab.label}</span>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Content */}
                <div className="max-w-6xl mx-auto">
                    {activeTab === 'predict' && <PredictionForm />}
                    {activeTab === 'rules' && <RulesInfo />}
                    {activeTab === 'history' && <PredictionHistory />}
                </div>
            </div>
        </div>
    );
}

export default Dashboard;
