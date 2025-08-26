import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { useState, Suspense, lazy } from "react";

const AddSprintModal = lazy(() =>
  import("@/features/BackLogs/component/add-sprint.modal").then((module) => ({
    default: module.AddSprintModal,
  }))
);

export function Header() {
  const [isSprintModalOpen, setIsSprintModalOpen] = useState(false);
  return (
    <>
      <header className="bg-white px-6 py-4">
        <div className="flex items-center gap-4">
          <div className="flex-1 flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold">Backlog</h1>
              <p className="text-sm text-gray-500">
                Manage user stories, sprints and tasks
              </p>
            </div>

            <div className="flex items-center gap-2">
              <Button
                size="sm"
                className="gap-2"
                onClick={() => setIsSprintModalOpen(true)}
              >
                <Plus className="w-4 h-4" />
                Create Sprint
              </Button>
              <Button size="sm" variant="outline" className="gap-2">
                <Plus className="w-4 h-4" />
                Add Task
              </Button>
              <Button size="sm" variant="outline" className="gap-2">
                <Plus className="w-4 h-4" />
                Add User Story
              </Button>
            </div>
          </div>
        </div>
      </header>

      <Suspense fallback={<div>Loading...</div>}>
        <AddSprintModal
          isOpen={isSprintModalOpen}
          onClose={() => setIsSprintModalOpen(false)}
        />
      </Suspense>
    </>
  );
}
