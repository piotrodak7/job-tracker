import { useEffect, useReducer } from 'react';
import type {
  JobApplication,
  Stage,
  JobApplicationChanges,
  JobApplicationFormValues,
} from './types';
import { ApplicationForm } from './components/ApplicationForm';
import { ApplicationList } from './components/ApplicationList';
import { Stats } from './components/Stats';
import { loadApplications, saveApplications } from './storage';
import { useQuery, useQueryClient, useMutation } from '@tanstack/react-query';
import { fetchApplications, createApplication, deleteApplication } from './api';

type Action =
  | { type: 'add'; application: JobApplication }
  | { type: 'remove'; id: string }
  | { type: 'changeStage'; id: string; stage: Stage }
  | { type: 'update'; id: string; changes: JobApplicationChanges };

function reducer(state: JobApplication[], action: Action): JobApplication[] {
  switch (action.type) {
    case 'add': {
      return [...state, action.application];
    }

    case 'remove': {
      return state.filter((item) => item.id !== action.id);
    }

    case 'changeStage': {
      return state.map((item) => {
        if (item.id === action.id) {
          return {
            ...item,
            stage: action.stage,
          };
        }
        return item;
      });
    }
    case 'update': {
      return state.map((item) => {
        if (item.id === action.id) {
          return {
            ...item,
            ...action.changes,
          };
        }
        return item;
      });
    }
  }
}

function App() {
  const [applications, dispatch] = useReducer(reducer, [], loadApplications);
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

  useEffect(() => {
    saveApplications(applications);
  }, [applications]);

  if (isPending) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>{error.message}</div>;
  }

  return (
    <div>
      <h1>Job Tracker</h1>
      <ApplicationForm
        onAdd={(values: JobApplicationFormValues) =>
          addApplicationMutation.mutate(values)
        }
      />
      <Stats applications={data} />
      <ApplicationList
        onRemove={(id: string) => deleteApplicationMutation.mutate(id)}
        onChangeStage={(id: string, stage: Stage) =>
          dispatch({ type: 'changeStage', id, stage })
        }
        applications={data}
        onUpdate={(id: string, changes: JobApplicationChanges) =>
          dispatch({ type: 'update', id, changes })
        }
      />
    </div>
  );
}

export default App;
