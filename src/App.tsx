import type {
  Stage,
  JobApplicationChanges,
  JobApplicationFormValues,
} from './types';
import { ApplicationForm } from './components/ApplicationForm';
import { ApplicationList } from './components/ApplicationList';
import { Stats } from './components/Stats';

import { useQuery, useQueryClient, useMutation } from '@tanstack/react-query';
import {
  fetchApplications,
  createApplication,
  deleteApplication,
  updateApplication,
} from './api';

function App() {
  const queryClient = useQueryClient();

  const { data, isPending, error } = useQuery({
    queryKey: ['applications'],
    queryFn: fetchApplications,
  });

  const addApplicationMutation = useMutation({
    mutationFn: createApplication,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['applications'] });
    },
  });

  const deleteApplicationMutation = useMutation({
    mutationFn: deleteApplication,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['applications'] });
    },
  });

  const updateApplicationMutation = useMutation({
    mutationFn: updateApplication,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['applications'] });
    },
  });

  return (
    <div>
      <h1>Job Tracker</h1>
      {isPending ? (
        <div>Loading...</div>
      ) : error ? (
        <div>{error.message}</div>
      ) : (
        <div>
          <ApplicationForm
            onAdd={(values: JobApplicationFormValues) =>
              addApplicationMutation.mutate(values)
            }
          />
          {addApplicationMutation.error && (
            <p role="alert">{addApplicationMutation.error.message}</p>
          )}
          {deleteApplicationMutation.error && (
            <p role="alert">{deleteApplicationMutation.error.message}</p>
          )}
          {updateApplicationMutation.error && (
            <p role="alert">{updateApplicationMutation.error.message}</p>
          )}
          <Stats applications={data} />
          <ApplicationList
            onRemove={(id: string) => deleteApplicationMutation.mutate(id)}
            onChangeStage={(id: string, stage: Stage) =>
              updateApplicationMutation.mutate({ id, changes: { stage } })
            }
            applications={data}
            onUpdate={(id: string, changes: JobApplicationChanges) =>
              updateApplicationMutation.mutate({ id, changes })
            }
          />
        </div>
      )}
    </div>
  );
}

export default App;
