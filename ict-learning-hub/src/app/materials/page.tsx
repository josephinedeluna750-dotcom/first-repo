import prisma from '@/lib/prisma';
import UploadMaterial from './upload-client';

export default async function MaterialsPage() {
  const resources = await prisma.resource.findMany({
    orderBy: { createdAt: 'desc' },
    include: { topic: true, lesson: true },
  });
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Learning Materials</h1>
      <UploadMaterial />
      <ul className="space-y-3">
        {resources.map((r) => (
          <li key={r.id} className="rounded-lg border p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">{r.title}</div>
                <div className="text-sm text-foreground/70">
                  {r.type} • {r.topic?.title || r.lesson?.title || 'General'}
                </div>
              </div>
              <a className="underline" href={r.url} target="_blank" rel="noreferrer">Open</a>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
