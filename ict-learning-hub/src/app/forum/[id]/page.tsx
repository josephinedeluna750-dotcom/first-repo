import prisma from '@/lib/prisma';
import { notFound } from 'next/navigation';
import NewPost from './post-client';

export default async function ThreadPage({ params }: { params: { id: string } }) {
  const thread = await prisma.forumThread.findUnique({ where: { id: params.id }, include: { posts: { include: { author: true }, orderBy: { createdAt: 'asc' } }, author: true } });
  if (!thread) return notFound();
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">{thread.title}</h1>
        <p className="text-foreground/70">by {thread.author?.name || 'Student'}</p>
      </div>
      <article className="rounded border p-4 whitespace-pre-wrap">{thread.body}</article>
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Replies</h2>
        <ul className="space-y-2">
          {thread.posts.map((p) => (
            <li key={p.id} className="rounded border p-3">
              <div className="text-sm text-foreground/70">{p.author?.name || 'Student'}</div>
              <div className="whitespace-pre-wrap">{p.body}</div>
            </li>
          ))}
        </ul>
      </section>
      <NewPost threadId={thread.id} />
    </div>
  );
}
