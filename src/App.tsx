import { useRef, useState } from 'react';
import { useAppStore } from './hooks/useAppStore';
import { ApplicantCard } from './components/ApplicantCard';
import { ReviewModal } from './components/ReviewModal';
import { ScoringSheet } from './components/ScoringSheet';
import { Upload, FileText, CheckCircle2, Table } from 'lucide-react';

function App() {
  const { applicants, addFiles, updateScore } = useAppStore();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [selectedApplicantId, setSelectedApplicantId] = useState<string | null>(null);
  const [showSheet, setShowSheet] = useState(false);

  const selectedApplicant = applicants.find(a => a.id === selectedApplicantId);
  const reviewedCount = applicants.filter(a => a.isReviewed).length;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans pb-20">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 text-indigo-700">
            <FileText size={28} />
            <h1 className="text-xl font-bold tracking-tight">Admission Helper</h1>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-6 px-4 py-2 bg-slate-100 rounded-full text-sm font-medium text-slate-600">
              <span>Total: <strong className="text-slate-900">{applicants.length}</strong></span>
              <span className="w-px h-4 bg-slate-300"></span>
              <span className="flex items-center gap-1">
                Reviewed: <strong className="text-teal-600">{reviewedCount}</strong>
                <CheckCircle2 size={14} className="text-teal-500" />
              </span>
            </div>

            <button
              onClick={() => setShowSheet(true)}
              disabled={applicants.length === 0}
              className="p-2 text-slate-500 hover:bg-slate-100 hover:text-indigo-600 rounded-lg transition-colors flex items-center gap-2 text-sm font-medium disabled:opacity-50"
            >
              <Table size={20} /> Scoring Sheet
            </button>

            <button
              onClick={() => fileInputRef.current?.click()}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded-lg font-medium transition-colors flex items-center gap-2 shadow-sm shadow-indigo-200"
            >
              <Upload size={18} /> Upload PDF(s)
            </button>
            <input
              type="file"
              multiple
              accept=".pdf"
              className="hidden"
              ref={fileInputRef}
              onChange={(e) => addFiles(e.target.files)}
            />
          </div>
        </div>
      </header>

      {/* Main Board */}
      <main className="max-w-7xl mx-auto px-6 py-8">

        {applicants.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-32 text-center animate-in fade-in slide-in-from-bottom-4">
            <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center text-slate-400 mb-6">
              <Upload size={48} />
            </div>
            <h2 className="text-2xl font-bold text-slate-800 mb-2">No Applications Loaded</h2>
            <p className="text-slate-500 max-w-md mb-8">
              Start by uploading PDF application files. You can select multiple files at once.
            </p>
            <button
              onClick={() => fileInputRef.current?.click()}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-xl font-bold shadow-lg shadow-indigo-200 transition-all hover:scale-105"
            >
              Select Files from Computer
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 animate-in fade-in duration-500">
            {applicants.map(app => (
              <ApplicantCard
                key={app.id}
                applicant={app}
                onClick={() => setSelectedApplicantId(app.id)}
              />
            ))}
          </div>
        )}
      </main>

      {/* Modals */}
      {selectedApplicant && (
        <ReviewModal
          applicant={selectedApplicant}
          onClose={() => setSelectedApplicantId(null)}
          onSave={updateScore}
        />
      )}

      {showSheet && (
        <ScoringSheet
          applicants={applicants}
          onClose={() => setShowSheet(false)}
        />
      )}
    </div>
  );
}

export default App;
