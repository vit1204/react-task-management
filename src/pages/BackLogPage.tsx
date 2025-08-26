import { DefaultLayout } from "@/components/layout/DefaultLayout";
import { BacklogProvider } from "@/features/BackLogs/context/context";
import SprintList from "@/features/BackLogs/sprint-list";

function BackLogPage() {
  return (
    <BacklogProvider>
      <DefaultLayout>
        <SprintList />
      </DefaultLayout>
    </BacklogProvider>
  );
}

export default BackLogPage;
