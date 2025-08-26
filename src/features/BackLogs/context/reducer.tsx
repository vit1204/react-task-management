import type { Sprint, UserStory } from "@/types";

export interface BacklogState {
  sprints: Sprint[] | undefined;
  userStories: UserStory[] | undefined;
}

// Định nghĩa các action types
export type Action =
  | { type: "SET_SPRINTS"; payload: Sprint[] | undefined }
  | { type: "SET_USER_STORIES"; payload: UserStory[] | undefined }
  | {
      type: "ADD_SPRINT";
      payload: Sprint;
    }
  | {
      type: "ADD_USER_STORY";
      payload: UserStory;
    };

// Reducer function để xử lý state
export function backlogReducer(
  state: BacklogState,
  action: Action
): BacklogState {
  switch (action.type) {
    case "SET_SPRINTS":
      return { ...state, sprints: action.payload };
    case "SET_USER_STORIES":
      return { ...state, userStories: action.payload };
    case "ADD_SPRINT":
      return {
        ...state,
        sprints: state.sprints
          ? [...state.sprints, action.payload]
          : [action.payload],
      };
    default:
      return state;
  }
}
