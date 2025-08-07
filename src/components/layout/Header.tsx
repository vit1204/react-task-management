import { Button } from "@/components/ui/button";

export function Header() {
  return (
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
            <Button size="sm" className="gap-2">
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                />
              </svg>
              Create Sprint
            </Button>
            <Button size="sm" variant="outline" className="gap-2">
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                />
              </svg>
              Add Task
            </Button>
            <Button size="sm" variant="outline" className="gap-2">
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                />
              </svg>
              Add User Story
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
