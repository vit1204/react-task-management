import { Header } from "./Header";
import { Sidebar } from "./Sidebar";

interface DefaultLayoutProps {
  children: React.ReactNode;
}

export function DefaultLayout({ children }: DefaultLayoutProps) {
  return (
    <div className="flex h-screen">
      <Sidebar />

      {/* Main content area */}
      <div className="flex-1      flex flex-col">
        <Header />

        <main className="flex-1 p-6 bg-white overflow-y-auto">{children}</main>
      </div>
    </div>
  );
}
