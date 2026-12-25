import Link from "next/link";

export function Header() {
  return (
    <header className="relative z-10 flex justify-between gap-6 py-6 text-small">
      <Link href="/">Kasa</Link>
      <p className="text-right">UX/UI, branding and graphic designer</p>
    </header>
  );
}
