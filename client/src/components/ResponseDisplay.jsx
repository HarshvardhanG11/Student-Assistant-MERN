import React from 'react';
import ReactMarkdown from 'react-markdown';
import { CheckCircle2 } from 'lucide-react';

const ResponseDisplay = ({ response }) => {
    if (!response) return null;

    const { mode, data } = response;

    // Render for MCQs (structured JSON)
    if (mode === 'mcq') {
        if (!Array.isArray(data)) {
            return (
                <div className="p-6">
                    <p className="text-red-500">Error: Expected JSON array for MCQs, but received something else.</p>
                    <pre className="bg-slate-100 p-4 rounded text-sm overflow-x-auto">{JSON.stringify(data, null, 2)}</pre>
                </div>
            );
        }

        return (
            <div className="p-6 sm:p-8">
                <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center">
                    <CheckCircle2 className="w-6 h-6 text-green-500 mr-2" />
                    Generated Multiple-Choice Questions
                </h3>
                <div className="space-y-8">
                    {data.map((item, index) => (
                        <div key={index} className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
                            <h4 className="font-semibold text-slate-800 text-lg mb-4">
                                {index + 1}. {item.question}
                            </h4>
                            <div className="space-y-3">
                                {item.options?.map((opt, i) => {
                                    const isCorrect = opt === item.correctAnswer;
                                    return (
                                        <div
                                            key={i}
                                            className={`p-3 rounded-lg border flex items-center justify-between ${isCorrect ? 'bg-green-50 border-green-200 text-green-800' : 'bg-slate-50 border-slate-200 text-slate-700'
                                                }`}
                                        >
                                            <span className="font-medium">{String.fromCharCode(65 + i)}. {opt}</span>
                                            {isCorrect && (
                                                <span className="text-xs font-bold uppercase tracking-wider text-green-600 bg-green-100 px-2 py-1 rounded">
                                                    Correct
                                                </span>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    // Render text responses (Markdown)
    return (
        <div className="p-6 sm:p-8">
            <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center">
                <CheckCircle2 className="w-6 h-6 text-green-500 mr-2" />
                AI Response
            </h3>
            <div className="prose prose-slate max-w-none text-slate-700">
                {typeof data === 'string' ? (
                    <ReactMarkdown>{data}</ReactMarkdown>
                ) : (
                    <pre>{JSON.stringify(data, null, 2)}</pre>
                )}
            </div>
        </div>
    );
};

export default ResponseDisplay;
