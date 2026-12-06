import type { Metadata } from "next";
import CallCard from "@/components/CallCard";
import PageHeader from "@/components/PageHeader";
import { calls, getScheme } from "@/lib/data";
import { CALL_STATUS_LABEL } from "@/lib/labels";

export const metadata: Metadata = {
  title: "Open calls",
  description: "Everything you can apply to in India's semiconductor programmes right now, across ISM, DLI, C2S and NIELIT, with honest deadline flags.",
};

const order = ["open", "upcoming", "unknown", "closed"] as const;

export default function CallsPage() {
  return (
    <>
      <PageHeader
        title="See what you can apply to now"
        intro="What you can apply to right now, across ISM, DLI, C2S and NIELIT, in one list. The official sites mostly don't publish closing dates, so we say so instead of guessing."
      />
      {order.map((st) => {
        const list = calls.filter((c) => c.status === st);
        return list.length ? (
          <section key={st} className="mb-10">
            <h2 className="mb-3 ">{CALL_STATUS_LABEL[st]} <span className="text-base font-normal text-ink-muted">({list.length})</span></h2>
            <div className="grid gap-4 lg:grid-cols-2">
              {list.map((c) => <CallCard key={c.id} call={c} schemeName={getScheme(c.scheme_id)?.short_name} />)}
            </div>
          </section>
        ) : null;
      })}
      <p className="text-sm text-ink-muted">
        Want to know when something changes? Follow the <a href="/feed.xml" className="text-brand underline">updates feed</a> in any RSS reader.
      </p>
    </>
  );
}
