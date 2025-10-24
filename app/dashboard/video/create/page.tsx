"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type Document = {
  id: string;
  title: string;
  description: string;
  category: string;
};

export default function CreateVideoPage() {
  const [documents, setDocuments] = useState<Document[]>([]);
  const [selectedDoc, setSelectedDoc] = useState("");
  const [title, setTitle] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState<string>("");
  const router = useRouter();

  useEffect(() => {
    (async () => {
      const res = await fetch("/api/documents"); // your documents endpoint
      const data: Document[] = await res.json();
      setDocuments(data || []);
    })();
  }, []);

  const handleCreate = async () => {
    if (!selectedDoc) {
      setStatus("Please select a document.");
      return;
    }
    if (!title.trim()) {
      setStatus("Please enter a video title.");
      return;
    }
    if (!file) {
      setStatus("Please upload a video file.");
      return;
    }

    const formData = new FormData();
    formData.append("title", selectedDoc);
    formData.append("video", file);

    const res = await fetch("/api/videos", {
      method: "POST",
      body: formData,
    });

    const json = await res.json();
    if (res.ok) {
      setStatus("Video uploaded successfully!");
      router.push(`/dashboard/video`);
    } else {
      setStatus(json.error || "Failed to upload video.");
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-white shadow-md rounded-xl p-8">
      <h1 className="text-3xl font-bold mb-6">Upload a New Video</h1>

      <div className="space-y-5">
        {/* Document Select */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Select Document
          </label>
          <select
            value={selectedDoc}
            onChange={(e) => setSelectedDoc(e.target.value)}
            className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">-- Select Document --</option>
            {documents.map((doc) => (
              <option key={doc.id} value={doc.title}>
                {doc.title} {doc.category ? `(${doc.category})` : ""}
              </option>
            ))}
          </select>
        </div>

        {/* Video Title */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Video Title
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Introduction to React"
            className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Video File */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Upload Video
          </label>
          <input
            type="file"
            accept="video/*"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
            className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Submit Button */}
        <div className="pt-3">
          <button
            onClick={handleCreate}
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-medium"
          >
            Upload Video
          </button>
        </div>

        {/* Status Message */}
        {status && <p className="mt-3 text-sm text-gray-700">{status}</p>}
      </div>
    </div>
  );
}
