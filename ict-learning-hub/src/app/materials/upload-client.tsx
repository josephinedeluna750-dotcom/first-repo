"use client";
import { useState } from 'react';

export default function UploadMaterial() {
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [type, setType] = useState("ARTICLE");
  const [submitting, setSubmitting] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setMsg(null);
    const res = await fetch('/api/resources', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, url, type }),
    });
    setSubmitting(false);
    if (res.ok) {
      setMsg('Uploaded');
      setTitle('');
      setUrl('');
    } else {
      const j = await res.json().catch(() => ({}));
      setMsg(j.error || 'Failed');
    }
  }

  return (
    <form onSubmit={onSubmit} className="rounded border p-4 space-y-2">
      <div className="font-medium">Upload Material (URL)</div>
      <input className="border px-2 py-1 w-full" placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} required />
      <input className="border px-2 py-1 w-full" placeholder="URL (PDF/Video/Article)" value={url} onChange={(e) => setUrl(e.target.value)} required />
      <select className="border px-2 py-1" value={type} onChange={(e) => setType(e.target.value)}>
        <option>ARTICLE</option>
        <option>PDF</option>
        <option>VIDEO</option>
        <option>INTERACTIVE</option>
      </select>
      <button disabled={submitting} className="rounded bg-foreground text-background px-3 py-1 text-sm">{submitting ? 'Uploading...' : 'Upload'}</button>
      {msg && <div className="text-sm text-foreground/70">{msg}</div>}
    </form>
  );
}
