import React, { useMemo } from 'react';
import { Applicant } from '../types';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';
import { FileText, CheckCircle2 } from 'lucide-react';

interface ApplicantCardProps {
    applicant: Applicant;
    onClick: () => void;
}

export const ApplicantCard: React.FC<ApplicantCardProps> = ({ applicant, onClick }) => {
    // Transformation: User sees 1 (best) -> 5 (worst).
    // Chart needs: Value 5 (largest radius) -> Value 1 (smallest radius).
    // So we map: ChartValue = 6 - UserValue. 
    // If UserValue is 0 (unset), ChartValue is 0 (center).

    const data = useMemo(() => {
        const transform = (val: number) => (val === 0 ? 0 : 6 - val);

        // Order: Overall must be "Up". In Recharts Radar, first item is usually at 12 o'clock, but depends on startAngle.
        // Default PolarAngleAxis starts at 90deg (Right). We want Top.
        // We'll set startAngle={90} and order correctly.
        // Actually, standard Recharts starts at 90 (East). 90 is Top if we rotate.
        // Let's rely on standard order and just ensure "Overall" is prominent.

        return [
            { subject: 'Overall', A: transform(applicant.scores.overall), fullMark: 5 },
            { subject: 'Academic', A: transform(applicant.scores.academic), fullMark: 5 },
            { subject: 'Research', A: transform(applicant.scores.research), fullMark: 5 },
            { subject: 'Motivation', A: transform(applicant.scores.motivation), fullMark: 5 },
        ];
    }, [applicant.scores]);

    return (
        <div
            onClick={onClick}
            className={`
        relative bg-white rounded-xl border-2 p-4 cursor-pointer transition-all hover:shadow-lg hover:-translate-y-1
        ${applicant.isReviewed ? 'border-teal-500/50' : 'border-slate-200 hover:border-teal-400'}
      `}
        >
            <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3 overflow-hidden">
                    <div className="w-10 h-10 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600 shrink-0">
                        <FileText size={20} />
                    </div>
                    <h3 className="font-semibold text-slate-800 truncate" title={applicant.name}>
                        {applicant.name}
                    </h3>
                </div>
                {applicant.isReviewed && (
                    <CheckCircle2 className="text-teal-500 shrink-0" size={20} />
                )}
            </div>

            <div className="h-48 w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <RadarChart cx="50%" cy="50%" outerRadius="70%" data={data}>
                        <PolarGrid />
                        <PolarAngleAxis dataKey="subject" tick={{ fontSize: 10, fill: '#64748b' }} />
                        <PolarRadiusAxis angle={30} domain={[0, 5]} tick={false} axisLine={false} />
                        <Radar
                            name="Score"
                            dataKey="A"
                            stroke="#4f46e5"
                            fill="#6366f1"
                            fillOpacity={0.4}
                        />
                    </RadarChart>
                </ResponsiveContainer>
            </div>

            {/* Legend/Hint */}
            <div className="text-center text-xs text-slate-400 mt-2">
                {applicant.isReviewed ? (
                    <span className="font-medium text-slate-600">
                        Overall: {applicant.scores.overall}/5
                    </span>
                ) : (
                    "Click to review"
                )}
            </div>
        </div>
    );
};
