export type Stage =
  'applied' | 'hr' | 'tech' | 'offer' | 'rejected' | 'withdrawn';
export const STAGES: Stage[] = [
  'applied',
  'hr',
  'tech',
  'offer',
  'rejected',
  'withdrawn',
];

export interface JobApplication {
  id: string;
  company: string;
  position: string;
  stage: Stage;
  appliedAt: string;
  salary?: string;
  link?: string;
  notes?: string;
}

export type JobApplicationChanges = Partial<Omit<JobApplication, 'id'>>;
