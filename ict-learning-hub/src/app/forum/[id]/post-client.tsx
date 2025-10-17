"use client";
import { useState } from 'react';

export default function NewPost({ threadId }: { threadId: string }) {
  const [body, setBody] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    await fetch(`/api/forum/${threadId}/posts`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ body }) });
    setBody("");
    setLoading(false);
    location.reload();
  }

  return (
    <form onSubmit={submit} className="space-y-2">
      <textarea value={body} onChange={(e) => setBody(e.target.value)} className="w-full border p-2 h-28" placeholder="Write a reply..." />
      <button disabled={loading} className="rounded bg-foreground text-background px-3 py-1 text-sm">{loading ? 'Posting...' : 'Post Reply'}</button>
    </form>
  );
}
