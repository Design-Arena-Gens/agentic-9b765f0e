import { associates } from "@/lib/seed";
import { previewAllForToday } from "@/lib/scheduler";

async function sendNow() {
  "use server";
  await fetch(`${process.env.VERCEL_URL ? "https://" + process.env.VERCEL_URL : ""}/api/send`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ mode: "today" }),
  });
}

export default function Page() {
  const today = previewAllForToday(new Date());
  return (
    <main>
      <h1 style={{ marginTop: 0 }}>Agentic Scheduler</h1>
      <p style={{ color: "#9fb1c9" }}>
        Automatically dispatch scheduled work to associates via email, webhook, or logs.
      </p>

      <section
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 24,
          marginTop: 24,
        }}
      >
        <div>
          <h3>Associates</h3>
          <div
            style={{
              border: "1px solid #22304a",
              borderRadius: 8,
              padding: 12,
              background: "#0f182a",
            }}
          >
            {associates.map((a) => (
              <div
                key={a.id}
                style={{
                  padding: "8px 6px",
                  borderBottom: "1px solid #22304a",
                }}
              >
                <div style={{ fontWeight: 600 }}>{a.name}</div>
                <div style={{ color: "#9fb1c9", fontSize: 13 }}>
                  {a.email || a.channelWebhookUrl || "log-only"}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div>
          <h3>Today's Schedule (UTC)</h3>
          <div
            style={{
              border: "1px solid #22304a",
              borderRadius: 8,
              padding: 12,
              background: "#0f182a",
            }}
          >
            {today.map((t) => (
              <div
                key={t.scheduleId}
                style={{
                  padding: "8px 6px",
                  borderBottom: "1px solid #22304a",
                }}
              >
                <div style={{ fontWeight: 600 }}>{t.task.title}</div>
                <div style={{ color: "#9fb1c9", fontSize: 13 }}>
                  {new Date(t.dueAtIso).toUTCString()} ? {t.associate.name}
                </div>
              </div>
            ))}
          </div>

          <form action={sendNow} style={{ marginTop: 16 }}>
            <button
              type="submit"
              style={{
                background: "#2f6feb",
                color: "white",
                border: "none",
                borderRadius: 6,
                padding: "10px 14px",
                cursor: "pointer",
              }}
            >
              Send all scheduled for today
            </button>
          </form>
        </div>
      </section>

      <p style={{ marginTop: 24, fontSize: 13, color: "#9fb1c9" }}>
        Tip: Configure <code>RESEND_API_KEY</code> and <code>FROM_EMAIL</code> for email, or <code>WEBHOOK_URL</code> for webhook delivery.
      </p>
    </main>
  );
}

