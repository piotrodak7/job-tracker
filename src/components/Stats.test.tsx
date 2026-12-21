// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import { render, screen, cleanup } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { Stats } from './Stats';
import type { JobApplication, Stage } from '../types';

afterEach(cleanup);

function makeApplication(stage: Stage): JobApplication {
  return {
    company: 'Test',
    position: 'Test',
    link: 'Test',
    salary: 'Test',
    id: crypto.randomUUID(),
    stage: stage,
    appliedAt: new Date().toISOString().substring(0, 10),
  };
}

describe('Stats', () => {
  it('shows zeros when there are no applications', () => {
    render(<Stats applications={[]} />);
    expect(screen.getByText('Total: 0 Active: 0')).toBeInTheDocument();
    expect(screen.getByText('applied: 0')).toBeInTheDocument();
  });

  it('counts applications by stage and excludes rejected and withdrawn from active', () => {
    const applications = [
      makeApplication('applied'),
      makeApplication('applied'),
      makeApplication('tech'),
      makeApplication('rejected'),
      makeApplication('withdrawn'),
    ];
    render(<Stats applications={applications} />);
    expect(screen.getByText('Total: 5 Active: 3')).toBeInTheDocument();
    expect(screen.getByText('applied: 2')).toBeInTheDocument();
    expect(screen.getByText('tech: 1')).toBeInTheDocument();
    expect(screen.getByText('rejected: 1')).toBeInTheDocument();
    expect(screen.getByText('hr: 0')).toBeInTheDocument();
  });
});
