export const metadata = {
  title: "PulseArena",
};

import { EventProvider } from "./context";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{
        margin: 0,
        fontFamily: "'Inter', system-ui, sans-serif",
        background: "linear-gradient(to bottom right, black, #111)",
        color: "white",
        minHeight: "100vh"
      }}>
        <EventProvider>
          {children}
        </EventProvider>
      </body>
    </html>
  );
}
