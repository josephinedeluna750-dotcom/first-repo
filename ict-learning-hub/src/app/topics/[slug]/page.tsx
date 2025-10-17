import prisma from '@/lib/prisma';
import { notFound } from 'next/navigation';
import Link from 'next/link';

interface Params { params: { slug: string } }

export default async function TopicDetailPage({ params }: Params) {
  const topic = await prisma.topic.findUnique({
    where: { slug: params.slug },
    include: { lessons: { orderBy: { orderIndex: 'asc' } }, resources: true },
  });
  if (!topic) return notFound();
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">{topic.title}</h1>
        <p className="text-foreground/70">{topic.description}</p>
      </div>
      <section>
        <h2 className="text-xl font-semibold mb-3">Lessons</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {topic.lessons.map((l) => (
            <Link key={l.id} href={`/lessons/${l.slug}`} className="rounded-lg border p-4 hover:bg-foreground/5">
              <div className="font-medium">{l.title}</div>
              <div className="text-sm text-foreground/70">{l.summary}</div>
            </Link>
          ))}
        </div>
      </section>
      <section>
        <h2 className="text-xl font-semibold mb-3">Resources</h2>
        <ul className="space-y-2">
          {topic.resources.map((r) => (
            <li key={r.id}>
              <a className="underline" href={r.url} target="_blank" rel="noreferrer">
                {r.title}
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
