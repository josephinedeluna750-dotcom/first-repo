import { PrismaClient, TopicCategory, ResourceType } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // Topics
  const topics = [
    { slug: 'programming', title: 'Programming', description: 'Learn fundamentals and advanced programming concepts', category: 'PROGRAMMING' },
    { slug: 'web-development', title: 'Web Development', description: 'Frontend and backend web development', category: 'WEB_DEVELOPMENT' },
    { slug: 'data-science', title: 'Data Science', description: 'Data analysis, statistics, and ML basics', category: 'DATA_SCIENCE' },
    { slug: 'networking', title: 'Networking', description: 'Computer networks, protocols, and architectures', category: 'NETWORKING' },
    { slug: 'cybersecurity', title: 'Cybersecurity', description: 'Security principles, threats, and defenses', category: 'CYBERSECURITY' },
    { slug: 'ai', title: 'Artificial Intelligence', description: 'AI concepts and applications', category: 'AI' },
    { slug: 'machine-learning', title: 'Machine Learning', description: 'ML algorithms and model building', category: 'MACHINE_LEARNING' },
    { slug: 'cloud-computing', title: 'Cloud Computing', description: 'Cloud services and architectures', category: 'CLOUD_COMPUTING' },
    { slug: 'iot', title: 'Internet of Things', description: 'IoT devices, protocols, and platforms', category: 'IOT' },
  ] as const;

  for (const t of topics) {
    await prisma.topic.upsert({
      where: { slug: t.slug },
      update: {},
      create: {
        slug: t.slug,
        title: t.title,
        description: t.description,
        category: t.category as unknown as TopicCategory,
      },
    });
  }

  // Sample lessons
  const programming = await prisma.topic.findUnique({ where: { slug: 'programming' } });
  if (programming) {
    const lesson = await prisma.lesson.upsert({
      where: { slug: 'intro-to-programming' },
      update: {},
      create: {
        slug: 'intro-to-programming',
        title: 'Introduction to Programming',
        summary: 'Variables, control flow, and functions',
        content: 'Welcome to programming! Learn the basics including variables, conditionals, loops, and functions.',
        topicId: programming.id,
        orderIndex: 1,
        quizzes: {
          create: {
            title: 'Intro Quiz',
            questions: {
              create: [
                { prompt: 'What is a variable?', options: ['A constant value', 'A named storage for data', 'A loop', 'A function'], answerIdx: 1 },
                { prompt: 'Which is a loop?', options: ['if', 'switch', 'for', 'return'], answerIdx: 2 },
              ],
            },
          },
        },
      },
    });

    await prisma.resource.create({
      data: {
        title: 'Intro to Programming PDF',
        type: 'PDF' as unknown as ResourceType,
        url: 'https://example.com/intro.pdf',
        description: 'Starter notes for programming basics',
        lessonId: lesson.id,
      },
    });
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
