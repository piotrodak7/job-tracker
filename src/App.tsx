import { useReducer } from "react";
import type { JobApplication, Stage } from "./types";
import {ApplicationForm} from "./components/ApplicationForm"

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
  const [applications, dispatch] = useReducer(reducer, [])

  return (
    <div>
      <h1>Job Tracker</h1>
      <ApplicationForm onAdd={(application: JobApplication) => dispatch({ type: 'add', application })} />
      <pre>{JSON.stringify(applications, null, 2)}</pre>
    </div>
  )
}

export default App
