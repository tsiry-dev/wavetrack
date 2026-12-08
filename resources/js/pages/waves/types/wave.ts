export const WaveStatus = {
  PLANIFIER: 'planifier',
  EN_COURS: 'en_cours',
  TERMINER: 'terminer',
} as const;

export type WaveStatusType = (typeof WaveStatus)[keyof typeof WaveStatus];


// 'planifier' | 'en_cours' | 'terminer';

export type Wave = {
    id: number;
    title: string;
    slug: string;
    status: WaveStatusType;
    startDate: string;
    endDate: string;
    formateurs: string[];
};
