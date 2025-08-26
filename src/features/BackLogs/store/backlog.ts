import { useBacklog } from "../context/context";

// Hook to get all sprints
function useAllSprints() {
  const { state } = useBacklog();
  return state.sprints;
}

// Hook to get all user stories
function useAllUserStories() {
  const { state } = useBacklog();
  return state.userStories ?? [];
}

// Hook to get user stories for a specific sprint
function useSprintUserStories(sprintId: number, enabled: boolean) {
  const { state } = useBacklog();
  const sprintUserStories =
    enabled && state.userStories
      ? state.userStories.filter((story) => story.sprintId === sprintId)
      : [];

  return { data: sprintUserStories };
}

export default {
  useAllSprints,
  useAllUserStories,
  useSprintUserStories,
};
