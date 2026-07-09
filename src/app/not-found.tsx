import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-5">
      <p className="font-display text-6xl text-[var(--color-gold)] mb-4">404</p>
      <h1 className="font-display text-3xl mb-3">This drape has come undone</h1>
      <p className="text-black/60 mb-8 max-w-sm">
        The page you&apos;re looking for doesn&apos;t exist, or may have moved.
      </p>
      <Link
        href="/products"
        className="bg-[var(--color-maroon)] text-white px-7 py-3 text-sm tracking-widest uppercase hover:bg-[var(--color-maroon-dark)]"
      >
        Browse the Collection
      </Link>
    </div>
  );
}
