import { ReactNode } from "react";

export default function Template({ children }: { children: ReactNode }) {
  return (
    <main className="route-page-enter flex min-h-screen w-full flex-col">
      {children}
    </main>
  );
}
