import prisma from '@/lib/prisma';

interface SearchParams { searchParams: { q?: string } }

export default async function SearchPage({ searchParams }: SearchParams) {
  const q = (searchParams.q || '').trim();
  const [topics, lessons, resources] = await Promise.all([
    prisma.topic.findMany({ where: { OR: [{ title: { contains: q } }, { description: { contains: q } }] }, take: 10 }),
    prisma.lesson.findMany({ where: { OR: [{ title: { contains: q } }, { summary: { contains: q } }] }, take: 10 }),
    prisma.resource.findMany({ where: { OR: [{ title: { contains: q } }, { description: { contains: q } }] }, take: 10 }),
  ]);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Search</h1>
      <div className="text-sm text-foreground/70">Query: {q || '—'}</div>
      <section>
        <h2 className="text-xl font-semibold mb-2">Topics</h2>
        <ul className="space-y-2">
          {topics.map((t) => (
            <li key={t.id}><a className="underline" href={`/topics/${t.slug}`}>{t.title}</a></li>
          ))}
        </ul>
      </section>
      <section>
        <h2 className="text-xl font-semibold mb-2">Lessons</h2>
        <ul className="space-y-2">
          {lessons.map((l) => (
            <li key={l.id}><a className="underline" href={`/lessons/${l.slug}`}>{l.title}</a></li>
          ))}
        </ul>
      </section>
      <section>
        <h2 className="text-xl font-semibold mb-2">Resources</h2>
        <ul className="space-y-2">
          {resources.map((r) => (
            <li key={r.id}><a className="underline" href={r.url} target="_blank" rel="noreferrer">{r.title}</a></li>
          ))}
        </ul>
      </section>
    </div>
  );
}
