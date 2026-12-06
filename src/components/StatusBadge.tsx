import type { Scheme } from "@/lib/schemas";
import { SCHEME_STATUS_LABEL } from "@/lib/labels";
import StatusChip, { type Tone } from "./StatusChip";

const tone: Record<Scheme["status"], Tone> = { open: "success", announced: "info", closed: "neutral", unknown: "warning" };

export default function StatusBadge({ status }: { status: Scheme["status"] }) {
  return <StatusChip tone={tone[status]}>{SCHEME_STATUS_LABEL[status]}</StatusChip>;
}
