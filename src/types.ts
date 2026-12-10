import { z } from 'zod';

export const StageSchema = z.enum([
  'applied',
  'hr',
  'tech',
  'offer',
  'rejected',
  'withdrawn',
]);

export const JobApplicationSchema = z.object({
  id: z.uuid(),
  company: z.string().min(1),
  position: z.string().min(1),
  stage: StageSchema,
  appliedAt: z.iso.date(),
  salary: z.string().optional(),
  link: z.string().optional(),
  notes: z.string().optional(),
});

export type JobApplication = z.infer<typeof JobApplicationSchema>;
export type Stage = z.infer<typeof StageSchema>;
export type JobApplicationChanges = Partial<Omit<JobApplication, 'id'>>;

export const STAGES = StageSchema.options;
