import "./globals.css";
import type { ReactNode } from "react";

export const metadata = {
  title: "Dr. Maya Reynolds | Anxiety Therapist in Santa Monica",
  description:
    "Therapy for anxiety, trauma, and burnout in Santa Monica. Warm, evidence-based support with Dr. Maya Reynolds.",
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
