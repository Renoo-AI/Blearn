import { Outlet } from 'react-router-dom';
import { TopBar } from './TopBar';

export function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-textMain">
      <TopBar />
      <main className="flex-1 flex flex-col">
        <Outlet />
      </main>
    </div>
  );
}
