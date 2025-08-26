"use client";

import { useEffect, useState } from "react";
import { Badge, Button } from "@/components/ui";
import type { Sprint } from "@/types";
import { UserStoryList } from "./user-story-list";
import { ChevronRight, Calendar, Users } from "lucide-react";
import backlogStore from "@/features/BackLogs/store/backlog";
import { getUserStories } from "@/api/user-story";
import { useBacklog } from "./context/context";

interface SprintItemProps {
  sprint: Sprint;
  isExpanded?: boolean;
}

export function SprintItem({ sprint, isExpanded = false }: SprintItemProps) {
  const [isOpen, setIsOpen] = useState(isExpanded);

  const { state, dispatch } = useBacklog();
  const { data: userStories } = backlogStore.useSprintUserStories(
    sprint.id,
    isOpen
  );
  const [isUserStoriesLoading, setIsUserStoriesLoading] = useState(false);
  const [isUserStoriesError, setIsUserStoriesError] = useState(false);

  useEffect(() => {
    const fetchUserStories = async () => {
      setIsUserStoriesLoading(true);
      setIsUserStoriesError(false);
      try {
        const data = await getUserStories();
        if (dispatch) {
          dispatch({ type: "SET_USER_STORIES", payload: data });
        }
      } catch (error) {
        setIsUserStoriesError(true);
        console.log(error);
      } finally {
        setIsUserStoriesLoading(false);
      }
    };

    if (isOpen && !state.userStories) {
      fetchUserStories();
    }
  }, [isOpen, state.userStories, dispatch]);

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
              <ChevronRight
                className={`w-4 h-4 transition-transform ${
                  isOpen ? "rotate-90" : ""
                }`}
              />
            </button>

            <div>
              <h3 className="font-semibold text-lg">{sprint.name}</h3>
              <div className="flex items-center gap-4 text-sm text-gray-500 mt-1">
                <div className="flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  <span>
                    {sprint.startDate} - {sprint.endDate}
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <Users className="w-3 h-3" />
                  <span>{sprint.goal ?? 0} stories</span>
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
            disabled={sprint.isActive}
          >
            {sprint.isActive ? "Started" : "Start Sprint"}
          </Button>
        </div>
      </div>

      {/* Sprint Content */}
      {isOpen && (
        <div className="p-4">
          {isUserStoriesLoading ? (
            <div>Loading user stories...</div>
          ) : isUserStoriesError ? (
            <div>Error loading user stories</div>
          ) : (
            <div className="space-y-4">
              <UserStoryList userStories={userStories} />
            </div>
          )}
        </div>
      )}
    </div>
  );
}
