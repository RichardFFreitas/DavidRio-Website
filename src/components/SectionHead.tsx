export default function SectionHead({ title, intro }: { title: string; intro?: string }) {
  return (
    <div className="sec-head">
      <h2>{title}</h2>
      {intro && <p>{intro}</p>}
    </div>
  );
}
