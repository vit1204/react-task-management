import { useCallback, useEffect, useState } from "react";
import { getSprints } from "@/api/sprint";
import { SprintItem } from "./sprint-item";
import backlogStore from "@/features/BackLogs/store/backlog";
import { useBacklog } from "./context/context";
function SprintList() {
  const sprints = backlogStore.useAllSprints();
  const { dispatch } = useBacklog();
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);

  const fetchSprints = useCallback(async () => {
    setIsLoading(true);
    setIsError(false);
    try {
      const data = await getSprints();
      if (dispatch) {
        dispatch({ type: "SET_SPRINTS", payload: data });
      }
    } catch (error) {
      setIsError(true);
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  }, [dispatch]);

  useEffect(() => {
    fetchSprints();
  }, [fetchSprints]);

  if (isLoading) {
    return <div>Loading sprints...</div>;
  }

  if (isError) {
    return <div>Error loading sprints</div>;
  }

  if (!sprints || sprints.length === 0) {
    return <div>No sprints available</div>;
  }

  return (
    <div className="space-y-4">
      {sprints.map((sprint) => (
        <SprintItem key={sprint.id} sprint={sprint} />
      ))}
    </div>
  );
}

export default SprintList;
