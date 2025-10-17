import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/authOptions';

export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const quizId = id;
  const formData = await req.formData();
  const quiz = await prisma.quiz.findUnique({ include: { questions: true }, where: { id: quizId } });
  if (!quiz) return NextResponse.json({ error: 'Quiz not found' }, { status: 404 });
  let score = 0;
  for (const q of quiz.questions) {
    const ans = formData.get(`q_${q.id}`);
    const picked = Number(ans);
    if (!Number.isNaN(picked) && picked === q.answerIdx) score += 1;
  }
  const total = quiz.questions.length;
  const user = await prisma.user.findUnique({ where: { email: session.user.email } });
  if (user) {
    await prisma.quizAttempt.create({ data: { quizId, userId: user.id, score } });
  }
  return NextResponse.redirect(new URL(`/lessons/${(await prisma.quiz.findUnique({ where: { id: quizId }, include: { lesson: true } }))!.lesson.slug}?score=${score}&total=${total}`, req.url));
}
