import { z } from 'zod';
import {
  type JobApplication,
  type JobApplicationFormValues,
  type JobApplicationChanges,
  JobApplicationSchema,
} from './types';

export async function fetchApplications(): Promise<JobApplication[]> {
  const res = await fetch('/api/applications');

  if (!res.ok) {
    throw new Error(`Failed to fetch applications: ${res.status}`);
  }

  const json: unknown = await res.json();
  return z.array(JobApplicationSchema).parse(json);
}

export async function createApplication(
  values: JobApplicationFormValues,
): Promise<JobApplication> {
  const res = await fetch('/api/applications', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(values),
  });

  if (!res.ok) {
    throw new Error(`Failed to create application: ${res.status}`);
  }

  const json: unknown = await res.json();
  return JobApplicationSchema.parse(json);
}

export async function deleteApplication(id: string): Promise<void> {
  const res = await fetch(`/api/applications/${id}`, {
    method: 'DELETE',
  });

  if (!res.ok) {
    throw new Error(`Failed to delete application: ${res.status}`);
  }
}

export async function updateApplication({
  id,
  changes,
}: {
  id: string;
  changes: JobApplicationChanges;
}): Promise<JobApplication> {
  const res = await fetch(`/api/applications/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(changes),
  });

  if (!res.ok) {
    throw new Error(`Failed to edit application: ${res.status}`);
  }

  const json: unknown = await res.json();
  return JobApplicationSchema.parse(json);
}
