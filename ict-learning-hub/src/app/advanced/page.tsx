import prisma from '@/lib/prisma';
import { TopicCategory } from '@prisma/client';

export default async function AdvancedPage() {
  const advancedCategories: TopicCategory[] = [
    TopicCategory.AI,
    TopicCategory.MACHINE_LEARNING,
    TopicCategory.CLOUD_COMPUTING,
    TopicCategory.IOT,
  ];
  const topics = await prisma.topic.findMany({
    where: { category: { in: advancedCategories } },
    orderBy: { title: 'asc' },
  });
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Advanced Study</h1>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {topics.map((t) => (
          <a key={t.id} href={`/topics/${t.slug}`} className="rounded-lg border p-4 hover:bg-foreground/5">
            <div className="font-medium">{t.title}</div>
            <div className="text-sm text-foreground/70">{t.description}</div>
          </a>
        ))}
      </div>
    </div>
  );
}
