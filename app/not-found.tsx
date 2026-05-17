import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center p-8">
      <h1 className="text-4xl font-display font-bold text-navy mb-3">404</h1>
      <p className="text-navy/70 mb-6">
        This fishing spot seems to be off the map.
      </p>
      <Link
        href="/"
        className="bg-accent text-white px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-accent/90"
      >
        Back to home
      </Link>
    </div>
  );
}
