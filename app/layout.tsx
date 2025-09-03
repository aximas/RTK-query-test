import { Outlet } from "react-router";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <main className="flex items-center justify-center pt-16 pb-4">
      <div className="max-w-[300px] w-full px-4">
        <Outlet />
      </div>
    </main>
  );
}
