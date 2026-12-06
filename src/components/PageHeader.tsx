export default function PageHeader({ title, intro, children }: { title: string; intro?: string; children?: React.ReactNode }) {
  return (
    <div className="mb-8">
      <h1>{title}</h1>
      {intro && <p className="bds-lead bds-measure mt-3">{intro}</p>}
      {children}
    </div>
  );
}
