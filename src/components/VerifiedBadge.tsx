import StatusChip from "./StatusChip";

export default function VerifiedBadge({ verified }: { verified: boolean }) {
  return verified ? (
    <StatusChip tone="success">Verified</StatusChip>
  ) : (
    <StatusChip tone="warning" title="Not yet checked against an official source">Unverified</StatusChip>
  );
}
