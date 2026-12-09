import { useState } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import {
  type Stage,
  type JobApplication,
  type JobApplicationChanges,
  STAGES,
} from '../types';

import { ApplicationEditForm } from './ApplicationEditForm';
interface ApplicationListProps {
  applications: JobApplication[];
  onRemove: (id: string) => void;
  onChangeStage: (id: string, stage: Stage) => void;
  onUpdate: (id: string, changes: JobApplicationChanges) => void;
}

export function ApplicationList({
  applications,
  onRemove,
  onChangeStage,
  onUpdate,
}: ApplicationListProps) {
  const [stageFilter, setStageFilter] = useLocalStorage<Stage | 'all'>(
    'job-tracker:stage-filter',
    'all',
  );
  const [editingId, setEditingId] = useState<string | null>(null);

  const filtered =
    stageFilter === 'all'
      ? applications
      : applications.filter((item) => item.stage === stageFilter);

  return (
    <div>
      <label htmlFor="stageFilter">Stage Filter</label>
      <select
        id="stageFilter"
        value={stageFilter}
        onChange={(e) => setStageFilter(e.target.value as Stage | 'all')}
      >
        <option value="all">All</option>
        {STAGES.map((stage) => (
          <option key={stage} value={stage}>
            {stage}
          </option>
        ))}
      </select>
      {applications.length === 0 && <div>No applications yet</div>}
      {filtered.length === 0 && applications.length > 0 && (
        <div>No applications match this filter</div>
      )}
      <ul>
        {filtered.map((item) => (
          <li key={item.id}>
            {editingId === item.id ? (
              <ApplicationEditForm
                application={item}
                onSave={(changes) => {
                  onUpdate(item.id, changes);
                  setEditingId(null);
                }}
                onCancel={() => setEditingId(null)}
              />
            ) : (
              <>
                <div>{`${item.company}: ${item.position}`}</div>
                <div>
                  {new Date(item.appliedAt).toLocaleDateString('pl-PL')}
                </div>
                <div>{item.salary ? item.salary : ''}</div>
                <div>
                  {item.link ? (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {item.link}
                    </a>
                  ) : (
                    ''
                  )}
                </div>
                <div>
                  <select
                    value={item.stage}
                    onChange={(e) =>
                      onChangeStage(item.id, e.target.value as Stage)
                    }
                  >
                    {STAGES.map((stage) => (
                      <option key={stage} value={stage}>
                        {stage}
                      </option>
                    ))}
                  </select>
                </div>
                <div>{item.notes ? item.notes : ''}</div>
                <div>
                  <button type="button" onClick={() => onRemove(item.id)}>
                    remove
                  </button>
                </div>
                <div>
                  <button type="button" onClick={() => setEditingId(item.id)}>
                    edit
                  </button>
                </div>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
