import React, { useState } from 'react';
import axios from 'axios';
import { Send, Loader2, BookOpen, Lightbulb, FileText, PenTool } from 'lucide-react';
import ResponseDisplay from './ResponseDisplay.jsx';

const AiAssistant = () => {
    const [prompt, setPrompt] = useState('');
    const [mode, setMode] = useState('explain');
    const [loading, setLoading] = useState(false);
    const [response, setResponse] = useState(null);
    const [error, setError] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!prompt.trim()) return;

        setLoading(true);
        setError(null);
        setResponse(null);

        try {
            // Connect to the backend
            const res = await axios.post('http://localhost:5000/api/ai/generate', {
                prompt,
                mode
            });

            setResponse({
                mode: res.data.mode,
                data: res.data.data
            });
        } catch (err) {
            console.error(err);
            setError(err.response?.data?.error || "Failed to reach the AI service. Please ensure the backend is running.");
        } finally {
            setLoading(false);
        }
    };

    const modeOptions = [
        { id: 'explain', label: 'Explain Concept', icon: Lightbulb },
        { id: 'mcq', label: 'Generate MCQs', icon: BookOpen },
        { id: 'summarize', label: 'Summarize Text', icon: FileText },
        { id: 'improve', label: 'Improve Writing', icon: PenTool }
    ];

    return (
        <div className="bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden">
            <div className="p-6 sm:p-8">
                <form onSubmit={handleSubmit} className="space-y-6">

                    {/* Mode Selection */}
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-3">
                            What do you need help with?
                        </label>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                            {modeOptions.map((option) => {
                                const Icon = option.icon;
                                const isSelected = mode === option.id;
                                return (
                                    <button
                                        type="button"
                                        key={option.id}
                                        onClick={() => setMode(option.id)}
                                        className={`flex items-center justify-center p-3 sm:p-4 rounded-xl border text-sm font-medium transition-all ${isSelected
                                                ? 'bg-blue-50 border-blue-600 text-blue-700 ring-1 ring-blue-600'
                                                : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50 hover:border-slate-300'
                                            }`}
                                    >
                                        <Icon className={`w-5 h-5 mr-2 ${isSelected ? 'text-blue-600' : 'text-slate-400'}`} />
                                        {option.label}
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* Input Area */}
                    <div>
                        <label htmlFor="prompt" className="block text-sm font-medium text-slate-700 mb-2">
                            Your Request or Text
                        </label>
                        <div className="relative">
                            <textarea
                                id="prompt"
                                rows="5"
                                className="block w-full rounded-xl border-slate-200 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-4 text-slate-800 bg-slate-50 transition-colors placeholder:text-slate-400"
                                placeholder={
                                    mode === 'explain' ? "e.g., Explain React hooks like I'm 5..." :
                                        mode === 'mcq' ? "e.g., The solar system..." :
                                            mode === 'summarize' ? "Paste a long article here..." :
                                                "Paste your draft here..."
                                }
                                value={prompt}
                                onChange={(e) => setPrompt(e.target.value)}
                                disabled={loading}
                            />
                        </div>
                    </div>

                    {/* Submit Button */}
                    <div className="flex justify-end">
                        <button
                            type="submit"
                            disabled={loading || !prompt.trim()}
                            className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-xl shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                        >
                            {loading ? (
                                <>
                                    <Loader2 className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" />
                                    Generating...
                                </>
                            ) : (
                                <>
                                    <Send className="-ml-1 mr-2 h-5 w-5" />
                                    Ask AI
                                </>
                            )}
                        </button>
                    </div>
                </form>

                {/* Error State */}
                {error && (
                    <div className="mt-6 p-4 rounded-lg bg-red-50 border border-red-200">
                        <div className="flex">
                            <div className="ml-3 text-sm text-red-600">
                                <p>{error}</p>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Response Display Area */}
            {response && !loading && !error && (
                <div className="border-t border-slate-100 bg-slate-50">
                    <ResponseDisplay response={response} />
                </div>
            )}
        </div>
    );
};

export default AiAssistant;
