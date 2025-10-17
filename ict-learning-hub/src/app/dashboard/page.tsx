import prisma from '@/lib/prisma';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/authOptions';
import Link from 'next/link';

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) {
    return (
      <div>
        <h1 className="text-2xl font-semibold mb-2">Dashboard</h1>
        <p>Please sign in to view your progress.</p>
      </div>
    );
  }
  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
    include: {
      progresses: { include: { lesson: true } },
      quizAttempts: { orderBy: { createdAt: 'desc' }, take: 10, include: { quiz: { include: { lesson: true } } } },
    },
  });
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Welcome, {session.user.name || 'Student'}</h1>
      <section>
        <h2 className="text-xl font-semibold mb-2">Your Progress</h2>
        <ul className="space-y-2">
          {user?.progresses.map((p) => (
            <li key={p.id} className="rounded border p-3">
              <div className="font-medium">{p.lesson.title}</div>
              <div className="text-sm text-foreground/70">Completed: {p.completed ? 'Yes' : 'No'} • Score: {p.score ?? '—'}</div>
            </li>
          ))}
        </ul>
      </section>
      <section>
        <h2 className="text-xl font-semibold mb-2">Recent Quiz Attempts</h2>
        <ul className="space-y-2">
          {user?.quizAttempts.map((a) => (
            <li key={a.id} className="rounded border p-3">
              <div className="font-medium">{a.quiz.title}</div>
              <div className="text-sm text-foreground/70">Lesson: {a.quiz.lesson.title} • Score: {a.score}</div>
            </li>
          ))}
        </ul>
      </section>
      <Link href="/topics" className="inline-block rounded-md bg-foreground text-background px-4 py-2 text-sm">Continue Learning</Link>
    </div>
  );
}
