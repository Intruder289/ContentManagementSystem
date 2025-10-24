"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

export default function Home() {
  const [docs, setDocs] = useState([]);
  const [title, setTitle] = useState("");

  const fetchDocs = async () => {
    const res = await fetch("/api/documents");
    setDocs(await res.json());
  };

  const createDoc = async () => {
    const res = await fetch("/api/documents", {
      method: "POST",
      body: JSON.stringify({ title }),
    });
    const doc = await res.json();
    window.location.href = `/editor/${doc.id}`;
  };

  useEffect(() => { fetchDocs(); }, []);

  return (
    <div className="max-w-2xl mx-auto py-10">
      <h1 className="text-3xl font-bold mb-6">📚 My Documents</h1>
      <div className="flex gap-2 mb-6">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="New document title"
          className="border p-2 grow"
        />
        <button onClick={createDoc} className="bg-blue-600 text-white px-4 rounded">
          Create
        </button>
      </div>

      <div className="space-y-3">
        {docs.map((d: any) => (
          <Link
            key={d.id}
            href={`/editor/${d.id}`}
            className="block border p-3 rounded hover:bg-gray-100"
          >
            {d.title}
          </Link>
        ))}
      </div>
    </div>
  );
}
