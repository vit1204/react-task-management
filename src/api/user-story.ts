import { $get } from "./axios";

export function getUserStoryDetail(userStoryId: string) {
  return $get(`/user-stories/${userStoryId}`);
}

export function getUserStories() {
  return $get("/user-stories");
}
