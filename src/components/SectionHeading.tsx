import Reveal from "./Reveal";

export default function SectionHeading({
  eyebrow,
  title,
  text,
  center = false,
  light = false,
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  center?: boolean;
  light?: boolean;
}) {
  return (
    <Reveal className={`mb-12 ${center ? "mx-auto text-center" : ""} max-w-3xl`}>
      {eyebrow && (
        <p className="mb-3 flex items-center gap-3 text-sm font-bold uppercase tracking-[0.25em] text-brand-dark">
          <span className="h-0.5 w-10 bg-brand" />
          {eyebrow}
        </p>
      )}
      <h2 className={`text-4xl font-extrabold uppercase leading-none sm:text-5xl ${light ? "text-white" : "text-navy-900"}`}>{title}</h2>
      {text && <p className={`mt-4 text-lg ${light ? "text-white/75" : "text-slate-600"}`}>{text}</p>}
    </Reveal>
  );
}
