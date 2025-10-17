import prisma from '@/lib/prisma';
import { notFound } from 'next/navigation';

interface Params { params: { slug: string } }

export default async function LessonPage({ params }: Params) {
  const lesson = await prisma.lesson.findUnique({
    where: { slug: params.slug },
    include: { quizzes: { include: { questions: true } }, topic: true },
  });
  if (!lesson) return notFound();
  const quiz = lesson.quizzes[0];
  return (
    <div className="space-y-6">
      <div>
        <div className="text-sm text-foreground/70">{lesson.topic.title}</div>
        <h1 className="text-2xl font-semibold">{lesson.title}</h1>
        <p className="text-foreground/70">{lesson.summary}</p>
      </div>
      <article className="prose dark:prose-invert max-w-none">
        <p>{lesson.content}</p>
      </article>
      {quiz && (
        <section className="space-y-3">
          <h2 className="text-xl font-semibold">{quiz.title}</h2>
          <form action={`/api/quiz/${quiz.id}/attempt`} method="post" className="space-y-4">
            {quiz.questions.map((q, idx) => {
              const options = (q.options as unknown as string[]);
              return (
                <fieldset key={q.id} className="border rounded p-3">
                  <legend className="font-medium">Q{idx + 1}. {q.prompt}</legend>
                  <div className="space-y-2">
                    {options.map((opt, i) => (
                      <label key={i} className="flex items-center gap-2">
                        <input type="radio" name={`q_${q.id}`} value={i} required />
                        <span>{opt}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>
              );
            })}
            <button className="rounded-md bg-foreground text-background px-4 py-2">Submit Quiz</button>
          </form>
        </section>
      )}
    </div>
  );
}
