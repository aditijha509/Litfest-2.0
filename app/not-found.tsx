import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="min-h-dvh w-full bg-[#040d0e] text-[#e2eceb] flex flex-col items-center justify-center px-6 text-center">
      <p className="font-[family-name:var(--font-medieval)] text-sm tracking-[0.2em] text-[#8db4b2]">
        Literary Club · Elysium
      </p>
      <h1 className="mt-3 font-[family-name:var(--font-medieval)] text-4xl sm:text-5xl text-[#e6f2f1] tracking-wide">
        Chamber Not Found
      </h1>
      <p className="mt-4 max-w-md text-base sm:text-lg italic text-[#b5cfce] leading-relaxed">
        The passage you seek remains sealed behind the storm.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center justify-center min-h-[44px] px-5 py-2 font-[family-name:var(--font-medieval)] text-sm tracking-wider text-[#eaf5f4] bg-[#122e30]/90 hover:bg-[#1a4144] border border-[#5f8d8c]/45 transition-colors rounded-sm"
      >
        Return to Alohomora
      </Link>
    </main>
  );
}
