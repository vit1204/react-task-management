import { UserStoryItem } from "./user-story-item";
import type { UserStory } from "@/types";

export function UserStoryList({ userStories }: { userStories: UserStory[] }) {
  return (
    <div className="space-y-4">
      {userStories.map((story) => (
        <UserStoryItem key={story.id} userStory={story} />
      ))}
    </div>
  );
}
