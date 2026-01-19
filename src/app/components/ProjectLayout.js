'use client';

import Link from 'next/link';

export default function ProjectLayout({
  title,
  children,
  showBackLink = true,
}) {
  return (
    <div className="bg-primaryBg text-primaryText min-h-screen flex flex-col">
      {showBackLink && (
        <nav className="relative z-20 max-w-6xl mx-auto px-4 py-6">
          <Link href="/" className="text-secondaryText hover:text-accent transition text-sm">
            ← Back to home
          </Link>
        </nav>
      )}
      <main className="flex-1 w-full overflow-y-auto snap-y snap-mandatory">
        <div className="max-w-3xl mx-auto p-6 space-y-12">{children}</div>
      </main>
    </div>
  );
}
