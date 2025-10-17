import Link from "next/link";

export default async function Home() {
  return (
    <div className="space-y-10">
      <section className="space-y-3">
        <h1 className="text-3xl font-semibold">ICT Learning Hub</h1>
        <p className="text-foreground/70 max-w-2xl">
          Explore Programming, Web Development, Data Science, Networking, Cybersecurity, and Emerging Technologies. Learn at your pace with curated paths, lessons, resources, and quizzes.
        </p>
        <div className="flex gap-3 flex-wrap">
          <Link href="/topics" className="rounded-md bg-foreground text-background px-4 py-2 text-sm">Explore Topics</Link>
          <Link href="/materials" className="rounded-md border px-4 py-2 text-sm">Learning Materials</Link>
          <Link href="/advanced" className="rounded-md border px-4 py-2 text-sm">Advanced Study</Link>
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3">Featured Lessons</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <LessonCard title="Introduction to Programming" href="/lessons/intro-to-programming" summary="Variables, control flow, and functions" />
        </div>
      </section>
    </div>
  );
}

function LessonCard({ title, summary, href }: { title: string; summary: string; href: string }) {
  return (
    <Link href={href} className="block rounded-lg border p-4 hover:bg-foreground/5">
      <div className="font-medium">{title}</div>
      <div className="text-sm text-foreground/70">{summary}</div>
    </Link>
  );
}
