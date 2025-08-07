"use client";

import { useState } from "react";
import { Badge, Button } from "@/components/ui";
import type { Sprint } from "@/types";
import { UserStoryList } from "./user-story-list";

interface SprintItemProps {
  sprint: Sprint;
  isExpanded?: boolean;
}

export function SprintItem({ sprint, isExpanded = false }: SprintItemProps) {
  const [isOpen, setIsOpen] = useState(isExpanded);

  return (
    <div className="bg-white border border-gray-200 rounded-lg mb-4">
      {/* Sprint Header */}
      <div className="p-4 border-b border-gray-100">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-1 hover:bg-gray-100 rounded"
            >
              <svg
                className={`w-4 h-4 transition-transform ${
                  isOpen ? "rotate-90" : ""
                }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
            <div>
              <h3 className="font-semibold text-lg">{sprint.title}</h3>
              <div className="flex items-center gap-4 text-sm text-gray-500 mt-1">
                <div className="flex items-center gap-1">
                  <svg
                    className="w-3 h-3"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                  <span>
                    {sprint.startDate} - {sprint.endDate}
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <svg
                    className="w-3 h-3"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                    />
                  </svg>
                  <span>{sprint.userStories.length} stories</span>
                </div>
              </div>
            </div>
            <Badge variant="secondary" className="ml-2">
              Planning
            </Badge>
          </div>
          <Button
            size="sm"
            className="bg-slate-900 hover:bg-slate-800 text-white"
            disabled={sprint.isStart}
          >
            {sprint.isStart ? "Started" : "Start Sprint"}
          </Button>
        </div>
      </div>

      {/* Sprint Content */}
      {isOpen && (
        <div className="p-4">
          <div className="space-y-4">
            <UserStoryList userStories={sprint.userStories} />
          </div>
        </div>
      )}
    </div>
  );
}
