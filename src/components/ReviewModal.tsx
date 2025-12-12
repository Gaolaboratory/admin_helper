import React, { useState, useEffect } from 'react';
import { Applicant, Scores, CATEGORIES, ScoreValue } from '../types';
import { X, Save } from 'lucide-react';

interface ReviewModalProps {
    applicant: Applicant;
    onClose: () => void;
    onSave: (id: string, scores: Scores, note: string) => void;
}

export const ReviewModal: React.FC<ReviewModalProps> = ({ applicant, onClose, onSave }) => {
    const [currentScores, setCurrentScores] = useState<Scores>(applicant.scores);
    const [note, setNote] = useState<string>(applicant.note || "");

    // Reset local state if applicant changes
    useEffect(() => {
        setCurrentScores(applicant.scores);
        setNote(applicant.note || "");
    }, [applicant]);

    const handleScoreChange = (category: keyof Scores, val: number) => {
        setCurrentScores(prev => ({ ...prev, [category]: val as ScoreValue }));
    };

    const handleSave = () => {
        onSave(applicant.id, currentScores, note);
        onClose();
    };

    const isComplete = CATEGORIES.every(cat => currentScores[cat.key] > 0);

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="bg-white rounded-xl shadow-2xl w-[95vw] h-[90vh] overflow-hidden flex flex-col">
                {/* Header */}
                <div className="h-14 px-6 border-b border-slate-200 flex justify-between items-center bg-white shrink-0">
                    <h2 className="text-lg font-bold text-slate-800">{applicant.name}</h2>
                    <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full text-slate-500">
                        <X size={24} />
                    </button>
                </div>

                {/* Content */}
                <div className="flex flex-1 overflow-hidden">
                    {/* PDF View - Left */}
                    <div className="flex-1 bg-slate-100 border-r border-slate-200">
                        <iframe
                            src={applicant.previewUrl}
                            className="w-full h-full"
                            title="Application PDF"
                        />
                    </div>

                    {/* Controls - Right */}
                    <div className="w-[400px] flex flex-col bg-white">
                        <div className="flex-1 overflow-y-auto p-6 space-y-6">
                            <div className="bg-amber-50 p-4 rounded-lg border border-amber-100 text-amber-800 text-sm">
                                <strong>Scoring Guide:</strong> 1 is Best (Exceptional), 5 is Worst (Not Recommended).
                            </div>

                            {CATEGORIES.map((cat) => (
                                <div key={cat.key} className="space-y-3">
                                    <div className="flex justify-between items-center">
                                        <label className="font-semibold text-slate-700">{cat.label}</label>
                                        <span className="text-sm font-bold text-indigo-600">
                                            {currentScores[cat.key] > 0 ? currentScores[cat.key] : '-'}
                                        </span>
                                    </div>
                                    <div className="flex gap-2">
                                        {[1, 2, 3, 4, 5].map((val) => (
                                            <button
                                                key={val}
                                                onClick={() => handleScoreChange(cat.key, val)}
                                                className={`
                          flex-1 h-10 rounded shadow-sm font-bold border transition-all
                          ${currentScores[cat.key] === val
                                                        ? 'bg-indigo-600 text-white border-indigo-600 ring-2 ring-offset-1 ring-indigo-500'
                                                        : 'bg-white text-slate-500 border-slate-200 hover:border-indigo-300 hover:text-indigo-500'
                                                    }
                        `}
                                            >
                                                {val}
                                            </button>
                                        ))}
                                    </div>
                                    <div className="flex justify-between text-[10px] text-slate-400 uppercase font-medium">
                                        <span>Best</span>
                                        <span>Worst</span>
                                    </div>
                                </div>
                            ))}

                            {/* Notes Field */}
                            <div className="space-y-2">
                                <label className="font-semibold text-slate-700 block">Notes / Comments</label>
                                <textarea
                                    className="w-full h-32 p-3 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none resize-none"
                                    placeholder="Add optional notes about this applicant..."
                                    value={note}
                                    onChange={(e) => setNote(e.target.value)}
                                />
                            </div>

                        </div>

                        <div className="p-6 border-t border-slate-100 bg-slate-50">
                            <button
                                onClick={handleSave}
                                disabled={!isComplete}
                                className={`w-full py-3 rounded-lg font-bold shadow-sm flex items-center justify-center gap-2
                  ${isComplete
                                        ? 'bg-indigo-600 text-white hover:bg-indigo-700'
                                        : 'bg-slate-300 text-slate-500 cursor-not-allowed'
                                    }
                `}
                            >
                                <Save size={18} /> Save Assessment
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
