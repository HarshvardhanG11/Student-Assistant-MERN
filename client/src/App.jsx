import React from 'react'
import AiAssistant from './components/AiAssistant.jsx'

function App() {
    return (
        <div className="min-h-screen bg-slate-50 flex flex-col items-center py-10 px-4 sm:px-6 lg:px-8">
            <div className="w-full max-w-4xl space-y-8">
                <div className="text-center">
                    <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight sm:text-5xl">
                        AI Student Assistant
                    </h1>
                    <p className="mt-3 text-lg text-slate-500 max-w-2xl mx-auto">
                        Your personal AI tutor. Ask questions, generate quizzes, summarize text, or improve your writing.
                    </p>
                </div>

                <AiAssistant />
            </div>
        </div>
    )
}

export default App
