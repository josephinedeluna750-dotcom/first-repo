"use client";
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useSession, signIn, signOut } from 'next-auth/react';
import { FormEvent, useState } from 'react';

export default function NavBar() {
  const { data: session } = useSession();
  const [query, setQuery] = useState('');
  const router = useRouter();

  function onSearch(e: FormEvent) {
    e.preventDefault();
    router.push(`/search?q=${encodeURIComponent(query)}`);
  }

  return (
    <header className="sticky top-0 z-40 border-b border-black/10 dark:border-white/10 bg-background/70 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center gap-4">
        <Link href="/" className="font-semibold text-lg">ICT Learning Hub</Link>
        <nav className="hidden md:flex gap-4 text-sm">
          <Link href="/topics" className="hover:underline">Topics</Link>
          <Link href="/materials" className="hover:underline">Materials</Link>
          <Link href="/advanced" className="hover:underline">Advanced</Link>
          <Link href="/dashboard" className="hover:underline">Dashboard</Link>
          <Link href="/forum" className="hover:underline">Community</Link>
        </nav>
        <form onSubmit={onSearch} className="ml-auto flex items-center gap-2">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search topics, lessons, resources..."
            className="rounded-md border px-3 py-1 text-sm bg-transparent focus:outline-none focus:ring-2 focus:ring-foreground/20"
          />
          <button className="rounded-md bg-foreground text-background px-3 py-1 text-sm">Search</button>
        </form>
        {session ? (
          <button onClick={() => signOut()} className="text-sm underline">Sign out</button>
        ) : (
          <button onClick={() => signIn('google')} className="text-sm underline">Sign in</button>
        )}
      </div>
    </header>
  );
}
