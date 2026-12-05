import type { CampaignPhase } from "@/config/campaigns/christmas";

/** Minutes east of UTC for `timeZone` at instant `t` (e.g. -300 for EST). */
function tzOffsetMinutes(t: number, timeZone: string) {
  const name =
    new Intl.DateTimeFormat("en-US", { timeZone, timeZoneName: "longOffset" })
      .formatToParts(t)
      .find((p) => p.type === "timeZoneName")?.value ?? "GMT";
  const m = name.match(/GMT([+-])(\d{2}):(\d{2})/);
  return m ? (m[1] === "-" ? -1 : 1) * (Number(m[2]) * 60 + Number(m[3])) : 0;
}

/** UTC timestamp of 00:00 on calendar date `date` (YYYY-MM-DD) in `timeZone`. */
export function zonedMidnight(date: string, timeZone: string) {
  const asUtc = Date.parse(`${date}T00:00:00Z`);
  return asUtc - tzOffsetMinutes(asUtc, timeZone) * 60_000;
}

/** The phase live at `now`, or null. Phase dates are inclusive calendar days. */
export function activePhase<P extends CampaignPhase>(phases: readonly P[], timeZone: string, now = Date.now()): P | null {
  return (
    phases.find((p) => {
      const start = zonedMidnight(p.start, timeZone);
      const endDay = new Date(Date.parse(`${p.end}T00:00:00Z`) + 86_400_000).toISOString().slice(0, 10);
      return now >= start && now < zonedMidnight(endDay, timeZone);
    }) ?? null
  );
}
