import { type JobApplication, JobApplicationSchema } from '../src/types.ts';
import { z } from 'zod';
import { readFile, writeFile } from 'node:fs/promises';

const FILE = new URL('./applications.json', import.meta.url);

export async function loadApplications(): Promise<JobApplication[]> {
  try {
    const text = await readFile(FILE, 'utf8');
    const parsed = JSON.parse(text);
    const safeParsed = z.array(JobApplicationSchema).safeParse(parsed);
    if (!safeParsed.success) {
      throw new Error('Invalid applications.json');
    }

    return safeParsed.data;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') {
      return [];
    }
    throw error;
  }
}

export async function saveApplications(applications: JobApplication[]) {
  await writeFile(FILE, JSON.stringify(applications, null, 2));
}
