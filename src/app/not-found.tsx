import Link from "next/link";

export default function NotFound() {
  return (
    <div className="grid min-h-[60vh] place-items-center px-5 py-20 text-center">
      <div>
        <p className="eyebrow">404</p>
        <h1 className="mt-4 font-display text-5xl">This page has evaporated.</h1>
        <Link href="/" className="btn btn-gold mt-10">
          Return home
        </Link>
      </div>
    </div>
  );
}
