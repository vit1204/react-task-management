import type { Sprint } from "@/types";
import { $get, $post } from "./axios/index";

export function getSprintDetail(sprintId: string) {
  return $get(`/sprints/${sprintId}`) as Promise<Sprint>;
}
export function getSprints() {
  return $get("/sprints") as Promise<Sprint[]>;
}

export function postSprint(data: Partial<Sprint>) {
  return $post("/sprints", data) as Promise<Sprint>;
}
