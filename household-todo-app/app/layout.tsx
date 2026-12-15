import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Household Todo List | REST API Demo",
  description:
    "A small todo app for learning how frontend applications interact with REST APIs.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
