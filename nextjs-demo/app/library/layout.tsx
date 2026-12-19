"use client";

import { ContextProvider } from "@/stores/global_reducer";
import { Suspense } from "react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ContextProvider>
      <Suspense fallback={<></>}>
        <main>{children}</main>
      </Suspense>
    </ContextProvider>
  );
}
