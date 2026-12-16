import { z } from 'zod';
import { type JobApplication, JobApplicationSchema } from './types';

export async function fetchApplications(): Promise<JobApplication[]> {
  const res = await fetch('/api/applications');
  if (!res.ok) {
    throw new Error(`Failed to fetch applications: ${res.status}`);
  }

  const json: unknown = await res.json();
  return z.array(JobApplicationSchema).parse(json);
}
