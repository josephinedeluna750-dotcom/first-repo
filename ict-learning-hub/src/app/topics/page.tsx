import prisma from '@/lib/prisma';
import Link from 'next/link';

export default async function TopicsPage() {
  const topics = await prisma.topic.findMany({ orderBy: { title: 'asc' } });
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Topics</h1>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {topics.map((t) => (
          <Link key={t.id} href={`/topics/${t.slug}`} className="rounded-lg border p-4 hover:bg-foreground/5">
            <div className="font-medium">{t.title}</div>
            <div className="text-sm text-foreground/70">{t.description}</div>
          </Link>
        ))}
      </div>
    </div>
  );
}
