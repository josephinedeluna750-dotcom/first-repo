"use client";
import { useState } from 'react';

export default function NewThreadPage() {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    const res = await fetch('/api/forum', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ title, body }) });
    setLoading(false);
    if (res.ok) {
      const t = await res.json();
      location.href = `/forum/${t.id}`;
    }
  }

  return (
    <div className="space-y-4 max-w-2xl">
      <h1 className="text-2xl font-semibold">New Thread</h1>
      <form onSubmit={submit} className="space-y-2">
        <input className="border px-2 py-1 w-full" placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
        <textarea className="border px-2 py-1 w-full h-48" placeholder="Body" value={body} onChange={(e) => setBody(e.target.value)} />
        <button disabled={loading} className="rounded bg-foreground text-background px-3 py-1 text-sm">{loading ? 'Posting...' : 'Create Thread'}</button>
      </form>
    </div>
  );
}
