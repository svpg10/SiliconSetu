import Link from "next/link";

// BDS breadcrumbs: the full trail from 640px, a single back link to the parent below it.
export default function Breadcrumbs({ trail, current }: { trail: [href: string, label: string][]; current: string }) {
  const [parentHref, parentLabel] = trail[trail.length - 1];
  return (
    <>
      <nav className="bds-crumbs mb-6 hidden sm:block" aria-label="Breadcrumb">
        <ol>
          {trail.map(([href, label]) => (
            <li key={href}><Link className="bds-link" href={href}>{label}</Link></li>
          ))}
          <li aria-current="page">{current}</li>
        </ol>
      </nav>
      <Link href={parentHref} className="bds-back bds-link mb-6 inline-block sm:hidden">Back to {parentLabel}</Link>
    </>
  );
}
