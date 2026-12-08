import { useEffect, useReducer } from "react";
import type { JobApplication, Stage } from "./types";
import { ApplicationForm } from "./components/ApplicationForm";
import { ApplicationList } from "./components/ApplicationList"
import { loadApplications, saveApplications } from "./storage";

type Action = { type: 'add'; application: JobApplication }
| { type: 'remove'; id: string } | { type: 'changeStage'; id: string;  stage: Stage};

function reducer(state: JobApplication[], action: Action): JobApplication[] {
  switch (action.type) {
    case 'add': {
      return [
        ...state,
        action.application,
      ];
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
  }
}

function App() {
  const [applications, dispatch] = useReducer(reducer, [], loadApplications);

  useEffect(() => {
    saveApplications(applications);
  }, [applications])

  return (
    <div>
      <h1>Job Tracker</h1>
      <ApplicationForm onAdd={(application: JobApplication) => dispatch({ type: 'add', application })} />
      <ApplicationList
        onRemove={(id: string) => dispatch({ type: 'remove', id })}
        onChangeStage={(id: string, stage: Stage) => dispatch({ type: 'changeStage', id, stage })}
        applications={applications}
      />
    </div>
  )
}

export default App
