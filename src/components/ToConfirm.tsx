import { isTodo } from "@/lib/labels";
import StatusChip from "./StatusChip";

/** Renders data text; contributor "TODO: …" notes become a small "to be confirmed" marker. */
export default function ToConfirm({ text }: { text: string }) {
  if (!isTodo(text)) return <>{text}</>;
  const before = text.split("TODO")[0].replace(/[\s.:(]+$/, "");
  return (
    <>
      {before && `${before}. `}
      <StatusChip tone="warning">Details to be confirmed</StatusChip>
    </>
  );
}
