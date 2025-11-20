export const metadata = {
  title: "Agentic Scheduler",
  description: "Automatically send scheduled work to associates",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        style={{
          fontFamily:
            "-apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Helvetica, Arial, sans-serif",
          margin: 0,
          background: "#0b1220",
          color: "#e6edf3",
        }}
      >
        <div
          style={{
            maxWidth: 980,
            margin: "0 auto",
            padding: "24px",
          }}
        >
          {children}
        </div>
      </body>
    </html>
  );
}

