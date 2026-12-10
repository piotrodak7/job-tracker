import { z } from 'zod';
import { type JobApplication, JobApplicationSchema } from './types';

const APPLICATIONS_KEY = 'job-tracker:applications';

export function loadApplications(): JobApplication[] {
  const stored = localStorage.getItem(APPLICATIONS_KEY);

  if (stored === null) {
    return [];
  }

  try {
    const parsed: unknown = JSON.parse(stored);
    const result = z.array(JobApplicationSchema).safeParse(parsed);
    if (result.success) {
      return result.data;
    }
    console.warn(result.error);
    return [];
  } catch {
    return [];
  }
}

export function saveApplications(applications: JobApplication[]) {
  try {
    localStorage.setItem(APPLICATIONS_KEY, JSON.stringify(applications));
  } catch (e) {
    console.error(e);
  }
}
