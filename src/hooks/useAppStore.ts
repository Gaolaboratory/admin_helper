import { useState, useCallback, useEffect } from 'react';
import { Applicant, Scores } from '../types';

export const useAppStore = () => {
    const [applicants, setApplicants] = useState<Applicant[]>([]);

    // Cleanup object URLs on unmount
    useEffect(() => {
        return () => {
            applicants.forEach(app => URL.revokeObjectURL(app.previewUrl));
        };
    }, []);

    const addFiles = useCallback((files: FileList | null) => {
        if (!files) return;

        const newApplicants: Applicant[] = Array.from(files)
            .filter(f => f.type === 'application/pdf')
            .map(file => {
                // Simple name extraction: "John_Doe_123.pdf" -> "John Doe 123"
                const name = file.name.replace('.pdf', '').replace(/[_-]/g, ' ');
                return {
                    id: crypto.randomUUID(),
                    name: name,
                    file: file,
                    previewUrl: URL.createObjectURL(file), // Create blob URL for iframe
                    scores: { overall: 0, academic: 0, research: 0, motivation: 0 },
                    isReviewed: false
                };
            });

        setApplicants(prev => [...prev, ...newApplicants]);
    }, [applicants]); // dependency on applicants for cleanup logic is not needed here actually, but safer to keep simple

    const updateScore = useCallback((id: string, newScores: Scores, note: string) => {
        setApplicants(prev => prev.map(app => {
            if (app.id === id) {
                return {
                    ...app,
                    scores: newScores,
                    note: note,
                    isReviewed: true,
                    reviewDate: new Date().toISOString()
                };
            }
            return app;
        }));
    }, []);

    return {
        applicants,
        addFiles,
        updateScore
    };
};
