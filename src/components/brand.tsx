import Link from "next/link";

export function Brand() {
  return (
    <Link href="/" className="group inline-flex items-center gap-3" aria-label="Vowly home">
      <span className="grid size-10 place-items-center rounded-full border border-champagne/50 bg-ivory text-champagne shadow-sm">
        <span className="font-serif text-2xl leading-none">V</span>
      </span>
      <span className="font-serif text-2xl font-semibold tracking-wide text-ink">Vowly</span>
    </Link>
  );
}
