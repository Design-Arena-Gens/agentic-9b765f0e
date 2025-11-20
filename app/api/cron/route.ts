export const runtime = "nodejs";

import { getDueAssignments } from "@/lib/scheduler";
import { sendAssignment } from "@/lib/mailer";

export async function GET() {
  const due = getDueAssignments(new Date());
  const results = [];
  for (const item of due) {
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

