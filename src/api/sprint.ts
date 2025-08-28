import type { Sprint } from "@/types";
import { HttpClient } from "./axios";

export function getSprintDetail(sprintId: string) {
  return HttpClient.request({
    url: `/sprints/${sprintId}`,
    method: "GET",
  }) as Promise<Sprint>;
}
export function getSprints() {
  return HttpClient.request({
    url: "/sprints",
    method: "GET",
  }) as Promise<Sprint[]>;
}

export function postSprint(data: Partial<Sprint>) {
  return HttpClient.request({
    url: "/sprints",
    method: "POST",
    data,
  }) as Promise<Sprint>;
}
