import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/authOptions';

type ResourceType = 'PDF' | 'VIDEO' | 'ARTICLE' | 'INTERACTIVE';

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const { title, url, type } = (await req.json()) as { title: string; url: string; type: ResourceType };
  if (!title || !url || !type) return NextResponse.json({ error: 'Missing fields' }, { status: 400 });
  const resource = await prisma.resource.create({ data: { title, url, type } });
  return NextResponse.json(resource);
}
