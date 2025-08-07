import { DefaultLayout } from "@/components/layout/DefaultLayout";
import { SprintList } from "@/features/BackLogs/sprint-list";
import { mockSprints } from "@/lib/mock-data";

function BackLogPage() {
  return (
    <DefaultLayout>
      <SprintList sprints={mockSprints} />
    </DefaultLayout>
  );
}

export default BackLogPage;
