import { HttpClient } from "./axios";

export function getUserStoryDetail(userStoryId: number) {
  return HttpClient.request({
    url: `/user-stories/${userStoryId}`,
    method: "GET",
  });
}

export function getUserStories() {
  return HttpClient.request({
    url: "/user-stories",
    method: "GET",
  });
}
