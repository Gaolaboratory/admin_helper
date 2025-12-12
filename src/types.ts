export type ScoreValue = 1 | 2 | 3 | 4 | 5 | 0; // 0 means not yet set

export interface Scores {
    overall: ScoreValue;
    academic: ScoreValue;
    research: ScoreValue;
    motivation: ScoreValue;
}

export interface Applicant {
    id: string;
    name: string;
    file: File;
    previewUrl: string;
    scores: Scores;
    isReviewed: boolean;
    reviewDate?: string;
    note?: string;
}

export const CATEGORIES: { key: keyof Scores; label: string }[] = [
    { key: 'overall', label: 'Overall Assessment' },
    { key: 'academic', label: 'Academic Performance' },
    { key: 'research', label: 'Research Experience' },
    { key: 'motivation', label: 'Motivation & Fit' },
];
