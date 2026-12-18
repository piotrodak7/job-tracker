import express from 'express';
import {
  type JobApplication,
  JobApplicationFormValuesSchema,
  JobApplicationChangesSchema,
  JobApplicationSchema,
} from '../src/types.ts';
import { loadApplications, saveApplications } from './storage.ts';

const app = express();
app.use(express.json());

const applications: JobApplication[] = await loadApplications();

function withoutNulls(obj: object) {
  return Object.fromEntries(
    Object.entries(obj).filter(([, value]) => value !== null),
  );
}

app.get('/applications', (_req, res) => {
  res.json(applications);
});

app.get('/applications/:id', (req, res) => {
  const application = applications.find((el) => el.id === req.params.id);
  if (!application) {
    res.status(404).json({ error: 'Not found' });
    return;
  }
  res.json(application);
});

app.post('/applications', async (req, res) => {
  const parsed = JobApplicationFormValuesSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.issues });
    return;
  }
  const application: JobApplication = JobApplicationSchema.parse(
    withoutNulls({
      ...parsed.data,
      id: crypto.randomUUID(),
      stage: 'applied',
      appliedAt: new Date().toISOString().substring(0, 10),
    }),
  );
  applications.push(application);
  await saveApplications(applications);
  res.status(201).json(application);
});

app.patch('/applications/:id', async (req, res) => {
  const index = applications.findIndex((el) => el.id === req.params.id);
  if (index === -1) {
    res.status(404).json({ error: 'Not found' });
    return;
  }
  const parsed = JobApplicationChangesSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.issues });
    return;
  }

  const patchData: JobApplication = JobApplicationSchema.parse(
    withoutNulls({
      ...applications[index],
      ...parsed.data,
    }),
  );
  applications[index] = patchData;
  await saveApplications(applications);
  res.json(patchData);
});

app.delete('/applications/:id', async (req, res) => {
  const index = applications.findIndex((el) => el.id === req.params.id);
  if (index === -1) {
    res.status(404).json({ error: 'Not found' });
    return;
  }
  applications.splice(index, 1);
  await saveApplications(applications);
  res.sendStatus(204);
});

app.listen(3001, () => console.log('http://localhost:3001'));
