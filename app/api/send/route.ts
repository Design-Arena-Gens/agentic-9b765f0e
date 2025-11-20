export const runtime = "nodejs";

import { previewAllForToday } from "@/lib/scheduler";
import { sendAssignment } from "@/lib/mailer";

export async function POST(request: Request) {
  const { mode } = await request.json().catch(() => ({ mode: "now" }));
  const items =
    mode === "today" ? previewAllForToday(new Date()) : previewAllForToday(new Date());
  const results = [];
  for (const item of items) {
    const res = await sendAssignment(item.associate, item.task);
    results.push({
      scheduleId: item.scheduleId,
      associate: item.associate.name,
      task: item.task.title,
      channel: res.channel,
      ok: res.ok,
    });
  }
  return Response.json({
    ranAt: new Date().toISOString(),
    count: results.length,
    results,
  });
}

