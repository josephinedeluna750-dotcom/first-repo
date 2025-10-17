import prisma from '@/lib/prisma';
import Link from 'next/link';

export default async function ForumPage() {
  const threads = await prisma.forumThread.findMany({ orderBy: { createdAt: 'desc' }, include: { author: true } });
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Community Forum</h1>
      <div className="space-y-3">
        {threads.map((t) => (
          <Link key={t.id} href={`/forum/${t.id}`} className="block rounded-lg border p-4 hover:bg-foreground/5">
            <div className="font-medium">{t.title}</div>
            <div className="text-sm text-foreground/70">by {t.author?.name || 'Student'}</div>
          </Link>
        ))}
      </div>
    </div>
  );
}
