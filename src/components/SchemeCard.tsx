import Link from "next/link";
import type { Scheme } from "@/lib/schemas";
import { FOR_WHOM_LABEL } from "@/lib/labels";
import Chip from "./Chip";
import StatusBadge from "./StatusBadge";
import VerifiedBadge from "./VerifiedBadge";

export default function SchemeCard({ scheme }: { scheme: Scheme }) {
  return (
    <Link href={`/schemes/${scheme.id}`} className="bds-card flex h-full flex-col">
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <StatusBadge status={scheme.status} />
        {!scheme.verified && <VerifiedBadge verified={false} />}
      </div>
      <h3>{scheme.short_name}</h3>
      <p className="!mb-2 text-ink-muted">{scheme.run_by}</p>
      <p className="flex-1">{scheme.summary}</p>
      <div className="flex flex-wrap gap-1.5">
        {scheme.for_whom.map((w) => <Chip key={w}>{FOR_WHOM_LABEL[w]}</Chip>)}
      </div>
    </Link>
  );
}
