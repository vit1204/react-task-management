"use client";

import { Badge } from "@/components/ui/badge";
import type { UserStory } from "@/types";

interface UserStoryItemrops {
  userStory: UserStory;
}

export function UserStoryItem({ userStory }: UserStoryItemrops) {
  // const getPriorityColor = (priority: string) => {
  //   const priorityObject: Record<string, string> = {
  //     high: "bg-red-100 text-red-800 border-red-200",
  //     medium: "bg-yellow-100 text-yellow-800 border-yellow-200",
  //     low: "bg-green-100 text-green-800 border-green-200",
  //     default: "bg-gray-100 text-gray-800 border-gray-200",
  //   };
  //   return priorityObject[priority] || priorityObject.default;
  // };

  // const getTaskPriorityColor = (assignee: string) => {
  //   const taskPriorityObject: Record<string, string> = {
  //     "Alice Green": "bg-red-100 text-red-800",
  //     "Bob Smith": "bg-yellow-100 text-yellow-800",
  //     default: "bg-green-100 text-green-800",
  //   };
  //   return taskPriorityObject[assignee] || taskPriorityObject.default;
  // };

  return (
    <div className="ml-6 bg-white border border-gray-200 border-l-4 border-l-blue-200 rounded-lg">
      {/* User Story Header */}
      <div className="p-4">
        <div className="flex items-start gap-3">
          <div className="flex items-center gap-2 mt-1">
            {/* <Badge className={getPriorityColor(userStory.priority)}>
              {userStory.priority}
            </Badge> */}
            {userStory.points && (
              <Badge variant="outline" className="text-xs">
                {userStory.points} pts
              </Badge>
            )}
          </div>
          <div className="flex-1">
            <h4 className="font-medium text-base mb-1">{userStory.title}</h4>
            <p className="text-sm text-gray-600 mb-2">
              {userStory.description}
            </p>
            <div className="flex items-center gap-2">
              {/* <button className="flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700">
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
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                Tasks ({userStory.tasks.length})
              </button> */}
            </div>
          </div>
        </div>
      </div>

      {/* Tasks */}

      {/* <div className="px-4 pb-4">
        <div className="space-y-3">
          {userStory.tasks.map((task) => (
            <div
              key={task.id}
              className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg"
            >
              <svg
                className={`w-4 h-4 mt-0.5 ${
                  task.isDone ? "text-green-600" : "text-gray-400"
                }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <div className="flex-1">
                <h5 className="font-medium text-sm">{task.title}</h5>
                <p className="text-xs text-gray-500 mt-1">{task.description}</p>
              </div>
              <Badge
                className={getTaskPriorityColor(task.assignee)}
                variant="secondary"
              >
                {task.assignee.split(" ")[0]}
              </Badge>
            </div>
          ))}
        </div>
      </div> */}
    </div>
  );
}
