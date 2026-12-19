import type { ReactNode } from "react";
import { Nav } from "@/components/nav";

export default function HowItWorksLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Nav solid />
      <main className="post-shell">{children}</main>
    </>
  );
}
