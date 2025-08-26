import { createContext, useContext, useReducer } from "react";
import { backlogReducer, type BacklogState, type Action } from "./reducer";

interface stateBacklogContextProps {
  state: BacklogState;
}
interface dispatchBacklogContextProps {
  dispatch?: React.Dispatch<Action>;
}

const stateBacklogContext = createContext<stateBacklogContextProps | undefined>(
  undefined
);
const dispatchBacklogContext = createContext<
  dispatchBacklogContextProps | undefined
>(undefined);

// Context provider
export function BacklogProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(backlogReducer, {
    sprints: undefined,
    userStories: undefined,
  });
  return (
    <stateBacklogContext.Provider value={{ state }}>
      <dispatchBacklogContext.Provider value={{ dispatch }}>
        {children}
      </dispatchBacklogContext.Provider>
    </stateBacklogContext.Provider>
  );
}
// eslint-disable-next-line react-refresh/only-export-components
export function useBacklog() {
  const stateContext = useContext(stateBacklogContext);
  const dispatchContext = useContext(dispatchBacklogContext);

  if (!stateContext || !dispatchContext) {
    throw new Error("useBacklog must be used within a BacklogProvider");
  }

  return {
    state: stateContext.state,
    dispatch: dispatchContext.dispatch,
  };
}
