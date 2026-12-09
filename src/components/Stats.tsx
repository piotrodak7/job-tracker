import { type JobApplication, type Stage, STAGES } from '../types';

interface StatsProps {
  applications: JobApplication[];
}

export function Stats({ applications }: StatsProps) {
  const counts = STAGES.reduce(
    (acc, stage) => {
      acc[stage] = 0;
      return acc;
    },
    {} as Record<Stage, number>,
  );

  for (const application of applications) {
    counts[application.stage] += 1;
  }

  const active = applications.filter(
    (item) => item.stage !== 'rejected' && item.stage !== 'withdrawn',
  ).length;

  return (
    <div>
      {`Total: ${applications.length} Active: ${active} `}
      {STAGES.map((stage) => (
        <span key={stage}>{`${stage}: ${counts[stage]} `}</span>
      ))}
    </div>
  );
}
