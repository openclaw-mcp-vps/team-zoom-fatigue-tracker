import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Team Zoom Fatigue Tracker",
  description: "Track team meeting fatigue and burnout. Monitor calendar density, back-to-back meetings, and get AI-powered scheduling recommendations."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="2c6e85a1-9056-43e6-b0fa-72b666a8acbe"></script>
      </head>
      <body>{children}</body>
    </html>
  );
}
