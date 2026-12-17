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
  company: z.string().trim().min(1),
  position: z.string().trim().min(1),
  stage: StageSchema,
  appliedAt: z.iso.date(),
  salary: z.string().trim().optional(),
  link: z.string().trim().optional(),
  notes: z.string().trim().optional(),
});

export const JobApplicationFormValuesSchema = JobApplicationSchema.omit({
  id: true,
  stage: true,
  appliedAt: true,
}).extend({
  company: z.string().trim().min(1, 'Company is required'),
  position: z.string().trim().min(1, 'Position is required'),
  salary: z
    .string()
    .trim()
    .optional()
    .nullable()
    .transform((v) => (v === '' ? null : v)),
  link: z
    .string()
    .trim()
    .optional()
    .nullable()
    .transform((v) => (v === '' ? null : v)),
});

export const JobApplicationChangesSchema = JobApplicationSchema.omit({
  id: true,
  appliedAt: true,
})
  .extend({
    salary: z.string().trim().optional().nullable(),
    link: z.string().trim().optional().nullable(),
  })
  .partial();

export type JobApplication = z.infer<typeof JobApplicationSchema>;
export type JobApplicationFormValues = z.infer<
  typeof JobApplicationFormValuesSchema
>;
export type Stage = z.infer<typeof StageSchema>;
export type JobApplicationChanges = z.infer<typeof JobApplicationChangesSchema>;

export const STAGES = StageSchema.options;
