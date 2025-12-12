import React, { useState, useMemo } from 'react';
import { Applicant, CATEGORIES } from '../types';
import { X, ArrowUpDown, ArrowUp, ArrowDown, FileDown, Download } from 'lucide-react';

interface ScoringSheetProps {
    applicants: Applicant[];
    onClose: () => void;
}

type SortField = 'name' | 'overall' | 'academic' | 'research' | 'motivation';
type SortDir = 'asc' | 'desc';

export const ScoringSheet: React.FC<ScoringSheetProps> = ({ applicants, onClose }) => {
    const [sortField, setSortField] = useState<SortField>('overall');
    const [sortDir, setSortDir] = useState<SortDir>('asc');

    // Filters state
    const [nameFilter, setNameFilter] = useState('');
    const [scoreFilters, setScoreFilters] = useState<Record<string, string>>({
        overall: '', academic: '', research: '', motivation: ''
    });

    const handleSort = (field: SortField) => {
        if (sortField === field) {
            setSortDir(prev => prev === 'asc' ? 'desc' : 'asc');
        } else {
            setSortField(field);
            setSortDir('asc');
        }
    };

    const filteredAndSorted = useMemo(() => {
        let result = [...applicants];

        // Filter
        if (nameFilter) {
            result = result.filter(a => a.name.toLowerCase().includes(nameFilter.toLowerCase()));
        }
        Object.entries(scoreFilters).forEach(([key, val]) => {
            if (val) {
                result = result.filter(a => a.scores[key as keyof typeof a.scores].toString().includes(val));
            }
        });

        // Sort
        result.sort((a, b) => {
            let va: any = sortField === 'name' ? a.name : a.scores[sortField];
            let vb: any = sortField === 'name' ? b.name : b.scores[sortField];

            if (va < vb) return sortDir === 'asc' ? -1 : 1;
            if (va > vb) return sortDir === 'asc' ? 1 : -1;
            return 0;
        });

        return result;
    }, [applicants, nameFilter, scoreFilters, sortField, sortDir]);

    const handleExportCSV = () => {
        const headers = ['ID', 'Name', 'Overall', 'Academic', 'Research', 'Motivation', 'Notes'];
        const rows = filteredAndSorted.map(app => [
            app.id,
            `"${app.name}"`,
            app.scores.overall,
            app.scores.academic,
            app.scores.research,
            app.scores.motivation,
            `"${(app.note || '').replace(/"/g, '""')}"` // Escape quotes in CSV
        ]);

        const csvContent = [
            headers.join(','),
            ...rows.map(row => row.join(','))
        ].join('\n');

        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.setAttribute('download', 'scoring_sheet.csv');
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const SortIcon = ({ field }: { field: SortField }) => {
        if (sortField !== field) return <ArrowUpDown size={14} className="text-slate-300" />;
        return sortDir === 'asc' ? <ArrowUp size={14} className="text-indigo-600" /> : <ArrowDown size={14} className="text-indigo-600" />;
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-in fade-in">
            <div className="bg-white rounded-xl shadow-xl w-[95vw] h-[90vh] flex flex-col overflow-hidden">
                <div className="p-6 border-b border-slate-200 flex justify-between items-center">
                    <div className="flex items-center gap-4">
                        <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
                            <FileDown className="text-indigo-600" /> Scoring Sheet
                        </h2>
                        <button
                            onClick={handleExportCSV}
                            className="px-3 py-1.5 bg-green-600 text-white rounded-md text-sm font-medium hover:bg-green-700 flex items-center gap-2 transition-colors shadow-sm"
                        >
                            <Download size={14} /> Export CSV
                        </button>
                    </div>

                    <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full text-slate-500">
                        <X size={24} />
                    </button>
                </div>

                <div className="flex-1 overflow-auto p-6">
                    <table className="w-full border-collapse">
                        <thead className="bg-slate-50 sticky top-0 z-10 shadow-sm">
                            <tr>
                                <th className="p-4 text-left min-w-[200px] border-b border-slate-200">
                                    <div className="flex flex-col gap-2">
                                        <button
                                            className="flex items-center gap-2 font-bold text-slate-700 hover:text-indigo-600 text-sm uppercase"
                                            onClick={() => handleSort('name')}
                                        >
                                            Applicant Name <SortIcon field="name" />
                                        </button>
                                        <input
                                            type="text"
                                            placeholder="Filter name..."
                                            className="px-2 py-1 text-xs border border-slate-300 rounded focus:ring-1 focus:ring-indigo-500"
                                            value={nameFilter}
                                            onChange={e => setNameFilter(e.target.value)}
                                        />
                                    </div>
                                </th>
                                {CATEGORIES.map(cat => (
                                    <th key={cat.key} className="p-4 text-center border-b border-slate-200 min-w-[120px]">
                                        <div className="flex flex-col items-center gap-2">
                                            <button
                                                className="flex items-center gap-2 font-bold text-slate-700 hover:text-indigo-600 text-sm uppercase"
                                                onClick={() => handleSort(cat.key as SortField)}
                                            >
                                                {cat.key} <SortIcon field={cat.key as SortField} />
                                            </button>
                                            <input
                                                type="text"
                                                placeholder="Filter..."
                                                className="px-2 py-1 text-xs border border-slate-300 rounded w-16 text-center focus:ring-1 focus:ring-indigo-500"
                                                value={scoreFilters[cat.key]}
                                                onChange={e => setScoreFilters(prev => ({ ...prev, [cat.key]: e.target.value }))}
                                            />
                                        </div>
                                    </th>
                                ))}
                                <th className="p-4 text-left border-b border-slate-200 min-w-[200px]">
                                    <span className="font-bold text-slate-700 text-sm uppercase">Notes</span>
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {filteredAndSorted.map(app => (
                                <tr key={app.id} className="hover:bg-indigo-50/30 transition-colors">
                                    <td className="p-4 text-slate-900 font-medium">{app.name}</td>
                                    {CATEGORIES.map(cat => {
                                        const val = app.scores[cat.key];
                                        return (
                                            <td key={cat.key} className="p-4 text-center">
                                                {val > 0 ? (
                                                    <span className={`
                             inline-flex items-center justify-center w-8 h-8 rounded-full font-bold text-sm
                             ${val === 1 ? 'bg-indigo-100 text-indigo-700' :
                                                            val === 2 ? 'bg-blue-100 text-blue-700' :
                                                                val === 3 ? 'bg-slate-100 text-slate-700' :
                                                                    'bg-red-50 text-red-600'}
                           `}>
                                                        {val}
                                                    </span>
                                                ) : (
                                                    <span className="text-slate-300">-</span>
                                                )}
                                            </td>
                                        );
                                    })}
                                    <td className="p-4 text-slate-600 text-sm max-w-[300px] truncate" title={app.note}>
                                        {app.note || '-'}
                                    </td>
                                </tr>
                            ))}
                            {filteredAndSorted.length === 0 && (
                                <tr>
                                    <td colSpan={5} className="p-8 text-center text-slate-400">
                                        No applicants found matching filters.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};
