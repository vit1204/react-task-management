import { SprintItem } from "./sprint-item";
import type { Sprint } from "@/types";

export function SprintList({ sprints }: { sprints: Sprint[] }) {
  return (
    <div className="space-y-4">
      {sprints.map((sprint) => (
        <SprintItem key={sprint.id} sprint={sprint} />
      ))}
    </div>
  );
}
